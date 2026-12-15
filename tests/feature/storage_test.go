package feature_test

import (
	"context"
	"fmt"
	"net/url"
	"strings"
	"testing"

	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/objstore"
	"app/services"
	"app/tests"
)

type fakeBucket struct {
	name    string
	public  bool
	objects map[string]int64
}

type fakeStorage struct {
	buckets map[string]*fakeBucket // by bucket name
	byID    map[string]*fakeBucket
	keys    map[string]string // access key -> name
	grants  map[string]bool   // bucketID|accessKey
	seq     int
}

func newFakeStorage() *fakeStorage {
	return &fakeStorage{
		buckets: map[string]*fakeBucket{},
		byID:    map[string]*fakeBucket{},
		keys:    map[string]string{},
		grants:  map[string]bool{},
	}
}

func (f *fakeStorage) CreateBucket(_ context.Context, bucket string, public bool) (string, error) {
	f.seq++
	id := fmt.Sprintf("gid-%d", f.seq)
	b := &fakeBucket{name: bucket, public: public, objects: map[string]int64{}}
	f.buckets[bucket] = b
	f.byID[id] = b
	return id, nil
}

func (f *fakeStorage) DeleteBucket(_ context.Context, bucket, _ string) error {
	delete(f.buckets, bucket)
	return nil
}

func (f *fakeStorage) SetPublic(_ context.Context, bucketID string, public bool) error {
	f.byID[bucketID].public = public
	return nil
}

func (f *fakeStorage) CreateKey(_ context.Context, name string) (string, string, error) {
	f.seq++
	access := fmt.Sprintf("GKfake%d", f.seq)
	f.keys[access] = name
	return access, "secret-" + access, nil
}

func (f *fakeStorage) DeleteKey(_ context.Context, accessKey string) error {
	delete(f.keys, accessKey)
	return nil
}

func (f *fakeStorage) AllowKey(_ context.Context, bucketID, accessKey string, _, _, _ bool) error {
	f.grants[bucketID+"|"+accessKey] = true
	return nil
}

func (f *fakeStorage) List(_ context.Context, bucket, dir string) ([]objstore.Entry, error) {
	b := f.buckets[bucket]
	entries := []objstore.Entry{}
	seenDirs := map[string]bool{}
	prefix := ""
	if dir != "" {
		prefix = dir + "/"
	}
	for key, size := range b.objects {
		if !strings.HasPrefix(key, prefix) {
			continue
		}
		rest := strings.TrimPrefix(key, prefix)
		if strings.Contains(rest, "/") {
			head := strings.SplitN(rest, "/", 2)[0]
			if !seenDirs[head] {
				seenDirs[head] = true
				entries = append(entries, objstore.Entry{Name: head, Path: prefix + head, Folder: true})
			}
			continue
		}
		entries = append(entries, objstore.Entry{Name: rest, Path: key, Size: size})
	}
	return entries, nil
}

func (f *fakeStorage) Search(_ context.Context, bucket, query string) ([]objstore.Entry, error) {
	b := f.buckets[bucket]
	entries := []objstore.Entry{}
	for key, size := range b.objects {
		if strings.Contains(strings.ToLower(key), strings.ToLower(query)) {
			entries = append(entries, objstore.Entry{Name: key, Path: key, Size: size})
		}
	}
	return entries, nil
}

func (f *fakeStorage) Usage(_ context.Context, bucket string) (int64, error) {
	var total int64
	for _, size := range f.buckets[bucket].objects {
		total += size
	}
	return total, nil
}

func (f *fakeStorage) Exists(_ context.Context, bucket, key string) (bool, error) {
	_, ok := f.buckets[bucket].objects[key]
	return ok, nil
}

func (f *fakeStorage) DeleteObject(_ context.Context, bucket, key string) error {
	delete(f.buckets[bucket].objects, key)
	return nil
}

func (f *fakeStorage) DeletePrefix(_ context.Context, bucket, prefix string) error {
	for key := range f.buckets[bucket].objects {
		if strings.HasPrefix(key, prefix) {
			delete(f.buckets[bucket].objects, key)
		}
	}
	return nil
}

func (f *fakeStorage) UploadURL(_ context.Context, bucket, key string) (objstore.Signed, error) {
	return objstore.Signed{URL: "https://s3.example.test/" + bucket + "/" + key + "?sig=put", Method: "PUT", Headers: map[string]string{}}, nil
}

func (f *fakeStorage) DownloadURL(_ context.Context, bucket, key string) (string, error) {
	return "https://s3.example.test/" + bucket + "/" + key + "?sig=get", nil
}

func (f *fakeStorage) PublicURL(_ context.Context, bucket, key string) (string, error) {
	return "https://" + bucket + ".files.example.test/" + key, nil
}

func (f *fakeStorage) PublicEndpoint() string { return "https://s3.example.test" }

func (f *fakeStorage) Region() string { return "garage" }

func TestGuestIsRedirectedFromStorage(t *testing.T) {
	client := tests.New(t)

	client.Get("/customer/storage").AssertRedirect("/login")
}

func TestAdminIsRedirectedFromStorage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/customer/storage").AssertRedirect("/admin")
}

func TestCustomerCanViewEmptyStorage(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/customer/storage").AssertOK().AssertInertia("customer/Storage").
		AssertProp("endpoint", "https://s3.nazxf.my.id")
}

func TestCustomerCanCreateBucket(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/customer/storage").Post("/customer/storage/buckets", url.Values{
		"name":   {"photos"},
		"public": {"1"},
	}).AssertRedirect("/customer/storage")

	full := fmt.Sprintf("u%d-photos", user.ID)
	bucket := fake.buckets[full]
	if bucket == nil {
		t.Fatalf("expected fake bucket %s to exist", full)
	}
	if !bucket.public {
		t.Fatal("expected bucket to be created public")
	}

	client.ActingAs(&user).Get("/customer/storage").AssertOK().
		AssertProp("buckets.0.name", "photos").
		AssertProp("buckets.0.public", true)
}

func TestBucketNameValidation(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/customer/storage").Post("/customer/storage/buckets", url.Values{
		"name": {"Bad Name!"},
	}).AssertRedirectBackWithErrors("name")

	if len(fake.buckets) != 0 {
		t.Fatal("expected no bucket to be created for an invalid name")
	}
}

func TestUploadURLRejectsOverQuotaAndDuplicates(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	bucket := models.StorageBucket{
		UserID: user.ID, Name: "photos", Bucket: fmt.Sprintf("u%d-photos", user.ID), BucketID: "gid-1",
	}
	if err := model.Create(client.Context(), &bucket); err != nil {
		t.Fatal(err)
	}
	id, err := fake.CreateBucket(client.Context(), bucket.Bucket, false)
	if err != nil {
		t.Fatal(err)
	}
	bucket.BucketID = id
	if err := model.Save(client.Context(), &bucket); err != nil {
		t.Fatal(err)
	}
	fake.buckets[bucket.Bucket].objects["hello.txt"] = models.StorageQuotaBytes - 10

	client.ActingAs(&user).PostJSON("/customer/storage/"+bucket.Bucket+"/uploads", map[string]any{
		"folder": "", "name": "hello.txt", "size": 5,
	}).AssertStatus(409)

	client.ActingAs(&user).PostJSON("/customer/storage/"+bucket.Bucket+"/uploads", map[string]any{
		"folder": "", "name": "new.txt", "size": 100,
	}).AssertStatus(413)

	client.ActingAs(&user).PostJSON("/customer/storage/"+bucket.Bucket+"/uploads", map[string]any{
		"folder": "", "name": "ok.txt", "size": 5,
	}).AssertOK().AssertSee("sig=put")
}

func TestRotateCredentialShowsSecretOnce(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	client.ActingAs(&user).PostJSON("/customer/storage/credentials/rotate", nil).
		AssertOK().AssertSee("secretKey").AssertSee("secret-GKfake")

	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if credential.AccessKey == "" || strings.HasPrefix(credential.AccessKey, "secret-") {
		t.Fatalf("expected only the access key stored, got %q", credential.AccessKey)
	}

	response := client.ActingAs(&user).Get("/customer/storage").AssertOK().
		AssertProp("credential.access_key", credential.AccessKey)
	_ = response
}

func TestToggleBucketPublic(t *testing.T) {
	client := tests.New(t)
	fake := newFakeStorage()
	services.From(client.Context()).Storage = fake
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/customer/storage/buckets", url.Values{
		"name": {"docs"},
	}).AssertRedirect("/customer/storage")

	full := fmt.Sprintf("u%d-docs", user.ID)
	client.ActingAs(&user).From("/customer/storage").Post("/customer/storage/buckets/"+full+"/toggle-public", url.Values{}).
		AssertRedirect("/customer/storage")

	client.ActingAs(&user).Get("/customer/storage").AssertOK().
		AssertProp("buckets.0.public", true)
	if !fake.buckets[full].public {
		t.Fatal("expected fake bucket to become public")
	}
}
