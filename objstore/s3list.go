package objstore

import (
	"cmp"
	"context"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/xml"
	"fmt"
	"io"
	"maps"
	"net/http"
	"net/url"
	"slices"
	"strings"
	"time"
)

// listPage is the XML subset ListObjectsV2 returns that the storage browser
// needs: keys, sizes, and last-modified times in one request instead of a
// HEAD per object.
type s3ListPage struct {
	Contents []struct {
		Key          string
		LastModified string
		Size         int64
	}
	CommonPrefixes []struct {
		Prefix string
	}
	IsTruncated           bool
	NextContinuationToken string
}

func (g *Garage) listPage(ctx context.Context, bucket string, query url.Values) (s3ListPage, error) {
	var page s3ListPage
	endpoint := strings.TrimRight(g.cfg.InternalEndpoint, "/") + "/" + bucket + "/"
	link, err := url.Parse(endpoint)
	if err != nil {
		return page, err
	}
	query.Set("list-type", "2")
	query.Set("max-keys", "1000")
	canonicalQuery := sigV4Query(query)
	link.RawQuery = canonicalQuery

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, link.String(), nil)
	if err != nil {
		return page, err
	}
	g.signListRequest(req, link, canonicalQuery)

	res, err := g.http.Do(req)
	if err != nil {
		return page, fmt.Errorf("objstore: list %s: %w", bucket, err)
	}
	defer res.Body.Close()

	raw, _ := io.ReadAll(io.LimitReader(res.Body, 8<<20))
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		return page, fmt.Errorf("objstore: list %s: %s: %s", bucket, res.Status, strings.TrimSpace(string(raw)))
	}
	if err := xml.Unmarshal(raw, &page); err != nil {
		return page, fmt.Errorf("objstore: decode list %s: %w", bucket, err)
	}

	return page, nil
}

func (g *Garage) signListRequest(req *http.Request, link *url.URL, canonicalQuery string) {
	now := time.Now().UTC()
	stamp := now.Format("20060102T150405Z")
	date := stamp[:8]
	payload := "UNSIGNED-PAYLOAD"
	req.Header.Set("X-Amz-Date", stamp)
	req.Header.Set("X-Amz-Content-Sha256", payload)

	canonicalPath := cmp.Or(link.EscapedPath(), "/")
	canonicalHeaders := "host:" + link.Host + "\n" +
		"x-amz-content-sha256:" + payload + "\n" +
		"x-amz-date:" + stamp + "\n"
	signedHeaders := "host;x-amz-content-sha256;x-amz-date"
	canonicalRequest := strings.Join([]string{
		http.MethodGet,
		canonicalPath,
		canonicalQuery,
		canonicalHeaders,
		signedHeaders,
		payload,
	}, "\n")

	scope := date + "/" + g.cfg.Region + "/s3/aws4_request"
	sum := sha256.Sum256([]byte(canonicalRequest))
	toSign := "AWS4-HMAC-SHA256\n" + stamp + "\n" + scope + "\n" + hex.EncodeToString(sum[:])

	key := hmacSHA256([]byte("AWS4"+g.cfg.AppSecretKey), date)
	for _, part := range []string{g.cfg.Region, "s3", "aws4_request"} {
		key = hmacSHA256(key, part)
	}
	signature := hex.EncodeToString(hmacSHA256(key, toSign))
	req.Header.Set("Authorization", "AWS4-HMAC-SHA256 Credential="+g.cfg.AppAccessKey+"/"+scope+", SignedHeaders="+signedHeaders+", Signature="+signature)
}

func hmacSHA256(key []byte, data string) []byte {
	mac := hmac.New(sha256.New, key)
	mac.Write([]byte(data))
	return mac.Sum(nil)
}

func sigV4Query(query url.Values) string {
	var pairs []string
	for _, name := range slices.Sorted(maps.Keys(query)) {
		for _, value := range slices.Sorted(slices.Values(query[name])) {
			pairs = append(pairs, sigV4Escape(name, false)+"="+sigV4Escape(value, false))
		}
	}
	return strings.Join(pairs, "&")
}

func sigV4Escape(value string, path bool) string {
	const hexDigits = "0123456789ABCDEF"
	var escaped strings.Builder
	for i := range len(value) {
		b := value[i]
		switch {
		case 'A' <= b && b <= 'Z', 'a' <= b && b <= 'z', '0' <= b && b <= '9', b == '-', b == '.', b == '_', b == '~', path && b == '/':
			escaped.WriteByte(b)
		default:
			escaped.Write([]byte{'%', hexDigits[b>>4], hexDigits[b&0xf]})
		}
	}
	return escaped.String()
}

func parseS3Time(value string) *time.Time {
	if value == "" {
		return nil
	}
	parsed, err := time.Parse(time.RFC3339, value)
	if err != nil {
		return nil
	}
	return &parsed
}
