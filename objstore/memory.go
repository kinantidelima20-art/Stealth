package objstore

import (
	"context"
	"fmt"
	"io"
	"sort"
	"strings"
)

type memoryObject struct {
	size int64
	data []byte
}

type memoryBucket struct {
	id      string
	name    string
	public  bool
	objects map[string]memoryObject
}

// Memory is an in-memory Storage adapter for tests, with one-shot failure
// injection per operation.
type Memory struct {
	buckets  map[string]*memoryBucket
	byID     map[string]*memoryBucket
	keys     map[string]string
	grants   map[string]bool
	failures map[string]error
	seq      int
}

func NewMemory() *Memory {
	return &Memory{
		buckets:  map[string]*memoryBucket{},
		byID:     map[string]*memoryBucket{},
		keys:     map[string]string{},
		grants:   map[string]bool{},
		failures: map[string]error{},
	}
}

// FailNext makes the named operation fail once with err.
func (m *Memory) FailNext(operation string, err error) {
	m.failures[operation] = err
}

func (m *Memory) fail(operation string) error {
	if err, ok := m.failures[operation]; ok {
		delete(m.failures, operation)
		return err
	}
	return nil
}

func (m *Memory) CreateBucket(_ context.Context, bucket string, public bool) (string, error) {
	if err := m.fail("CreateBucket"); err != nil {
		return "", err
	}
	m.seq++
	id := fmt.Sprintf("gid-%d", m.seq)
	b := &memoryBucket{id: id, name: bucket, public: public, objects: map[string]memoryObject{}}
	m.buckets[bucket] = b
	m.byID[id] = b
	return id, nil
}

func (m *Memory) DeleteBucket(_ context.Context, bucket, _ string) error {
	if err := m.fail("DeleteBucket"); err != nil {
		return err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	delete(m.byID, b.id)
	delete(m.buckets, bucket)
	return nil
}

func (m *Memory) SetPublic(_ context.Context, bucketID string, public bool) error {
	if err := m.fail("SetPublic"); err != nil {
		return err
	}
	b, ok := m.byID[bucketID]
	if !ok {
		return fmt.Errorf("objstore: bucket id %s not found", bucketID)
	}
	b.public = public
	return nil
}

func (m *Memory) CreateKey(_ context.Context, name string) (string, string, error) {
	if err := m.fail("CreateKey"); err != nil {
		return "", "", err
	}
	m.seq++
	access := fmt.Sprintf("GKmem%d", m.seq)
	m.keys[access] = name
	return access, "secret-" + access, nil
}

func (m *Memory) DeleteKey(_ context.Context, accessKey string) error {
	if err := m.fail("DeleteKey"); err != nil {
		return err
	}
	delete(m.keys, accessKey)
	suffix := "|" + accessKey
	for grant := range m.grants {
		if strings.HasSuffix(grant, suffix) {
			delete(m.grants, grant)
		}
	}
	return nil
}

func (m *Memory) AllowKey(_ context.Context, bucketID, accessKey string, _, _, _ bool) error {
	if err := m.fail("AllowKey"); err != nil {
		return err
	}
	if _, ok := m.byID[bucketID]; !ok {
		return fmt.Errorf("objstore: bucket id %s not found", bucketID)
	}
	m.grants[bucketID+"|"+accessKey] = true
	return nil
}

func (m *Memory) List(_ context.Context, bucket, dir string) ([]Entry, error) {
	if err := m.fail("List"); err != nil {
		return nil, err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return nil, fmt.Errorf("objstore: bucket %s not found", bucket)
	}

	entries := []Entry{}
	seenDirs := map[string]bool{}
	prefix := ""
	if dir != "" {
		prefix = dir + "/"
	}
	for key, obj := range b.objects {
		if !strings.HasPrefix(key, prefix) {
			continue
		}
		rest := strings.TrimPrefix(key, prefix)
		if strings.Contains(rest, "/") {
			head := strings.SplitN(rest, "/", 2)[0]
			if !seenDirs[head] {
				seenDirs[head] = true
				entries = append(entries, Entry{Name: head, Path: prefix + head, Folder: true})
			}
			continue
		}
		entries = append(entries, Entry{Name: rest, Path: key, Size: obj.size})
	}
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].Folder != entries[j].Folder {
			return entries[i].Folder
		}
		return entries[i].Name < entries[j].Name
	})
	return entries, nil
}

func (m *Memory) Search(_ context.Context, bucket, query string) ([]Entry, error) {
	if err := m.fail("Search"); err != nil {
		return nil, err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return nil, fmt.Errorf("objstore: bucket %s not found", bucket)
	}

	needle := strings.ToLower(query)
	entries := []Entry{}
	for key, obj := range b.objects {
		if strings.Contains(strings.ToLower(key), needle) {
			entries = append(entries, Entry{Name: key, Path: key, Size: obj.size})
		}
	}
	sort.Slice(entries, func(i, j int) bool { return entries[i].Name < entries[j].Name })
	return entries, nil
}

func (m *Memory) Usage(_ context.Context, bucket string) (int64, error) {
	if err := m.fail("Usage"); err != nil {
		return 0, err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return 0, fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	var total int64
	for _, obj := range b.objects {
		total += obj.size
	}
	return total, nil
}

func (m *Memory) Usages(ctx context.Context, buckets []string) (map[string]int64, error) {
	result := make(map[string]int64, len(buckets))
	for _, bucket := range buckets {
		usage, err := m.Usage(ctx, bucket)
		if err != nil {
			return nil, err
		}
		result[bucket] = usage
	}
	return result, nil
}

func (m *Memory) Exists(_ context.Context, bucket, key string) (bool, error) {
	if err := m.fail("Exists"); err != nil {
		return false, err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return false, nil
	}
	_, exists := b.objects[key]
	return exists, nil
}

func (m *Memory) PutObject(_ context.Context, bucket, key string, r io.Reader) error {
	if err := m.fail("PutObject"); err != nil {
		return err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	data, err := io.ReadAll(r)
	if err != nil {
		return err
	}
	b.objects[key] = memoryObject{size: int64(len(data)), data: data}
	return nil
}

func (m *Memory) GetObject(_ context.Context, bucket, key string) ([]byte, error) {
	if err := m.fail("GetObject"); err != nil {
		return nil, err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return nil, fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	obj, exists := b.objects[key]
	if !exists {
		return nil, fmt.Errorf("objstore: object %s not found", key)
	}
	if obj.data == nil && obj.size > 0 {
		return make([]byte, obj.size), nil
	}

	return append([]byte(nil), obj.data...), nil
}

func (m *Memory) DeleteObject(_ context.Context, bucket, key string) error {
	if err := m.fail("DeleteObject"); err != nil {
		return err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	delete(b.objects, key)
	return nil
}

func (m *Memory) DeletePrefix(_ context.Context, bucket, prefix string) error {
	if err := m.fail("DeletePrefix"); err != nil {
		return err
	}
	b, ok := m.buckets[bucket]
	if !ok {
		return fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	dir := strings.TrimSuffix(prefix, "/")
	if dir != "" {
		dir += "/"
	}
	for key := range b.objects {
		if strings.HasPrefix(key, dir) {
			delete(b.objects, key)
		}
	}
	return nil
}

func (m *Memory) DownloadURL(_ context.Context, bucket, key string) (string, error) {
	if err := m.fail("DownloadURL"); err != nil {
		return "", err
	}
	return "https://s3.example.test/" + bucket + "/" + key + "?sig=get", nil
}

func (m *Memory) PublicURL(_ context.Context, bucket, key string) (string, error) {
	if err := m.fail("PublicURL"); err != nil {
		return "", err
	}
	return "https://" + bucket + ".files.example.test/" + key, nil
}

func (m *Memory) SeedObject(bucket, key string, size int64) error {
	b, ok := m.buckets[bucket]
	if !ok {
		return fmt.Errorf("objstore: bucket %s not found", bucket)
	}
	b.objects[key] = memoryObject{size: size}
	return nil
}

func (m *Memory) BucketExists(bucket string) bool {
	_, ok := m.buckets[bucket]
	return ok
}

func (m *Memory) BucketCount() int { return len(m.buckets) }

func (m *Memory) Public(bucket string) bool {
	b, ok := m.buckets[bucket]
	return ok && b.public
}

func (m *Memory) HasObject(bucket, key string) bool {
	b, ok := m.buckets[bucket]
	if !ok {
		return false
	}
	_, exists := b.objects[key]
	return exists
}

func (m *Memory) ObjectSize(bucket, key string) (int64, bool) {
	b, ok := m.buckets[bucket]
	if !ok {
		return 0, false
	}
	obj, exists := b.objects[key]
	return obj.size, exists
}

func (m *Memory) HasKey(accessKey string) bool {
	_, ok := m.keys[accessKey]
	return ok
}

func (m *Memory) KeyCount() int { return len(m.keys) }

func (m *Memory) GrantCount() int { return len(m.grants) }
