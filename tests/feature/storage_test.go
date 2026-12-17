package feature_test

import (
	"fmt"
	"net/url"
	"strings"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/objstore"
	"app/services"
	"app/tests"
)

func TestGuestIsRedirectedFromStorage(t *testing.T) {
	client := tests.New(t)

	client.Get("/storage").AssertRedirect("/login")
}

func TestAdminIsRedirectedFromStorage(t *testing.T) {
	client := tests.New(t)
	admin := client.Create(factories.User.State(factories.Admin))

	client.ActingAs(&admin).Get("/storage").AssertRedirect("/admin")
}

func TestCustomerCanViewEmptyStorage(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Get("/storage").AssertOK().AssertInertia("customer/Storage").
		AssertProp("endpoint", "https://s3.nazxf.my.id")
}

func TestCustomerCanCreateBucket(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/storage").Post("/storage/buckets", url.Values{
		"name":   {"photos"},
		"public": {"1"},
	}).AssertRedirect("/storage")

	full := fmt.Sprintf("u%d-photos", user.ID)
	if !memory.BucketExists(full) {
		t.Fatalf("expected memory bucket %s to exist", full)
	}
	if !memory.Public(full) {
		t.Fatal("expected bucket to be created public")
	}

	client.ActingAs(&user).Get("/storage").AssertOK().
		AssertSee("photos").
		AssertProp("buckets.0.name", "photos").
		AssertProp("buckets.0.public", true)
}

func TestBucketNameValidation(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).From("/storage").Post("/storage/buckets", url.Values{
		"name": {"Bad Name!"},
	}).AssertRedirectBackWithErrors("name")

	if memory.BucketCount() != 0 {
		t.Fatal("expected no bucket to be created for an invalid name")
	}
}

func TestUploadURLRejectsOverQuotaAndDuplicates(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	bucket := models.StorageBucket{
		UserID: user.ID, Name: "photos", Bucket: fmt.Sprintf("u%d-photos", user.ID),
	}
	if err := model.Create(client.Context(), &bucket); err != nil {
		t.Fatal(err)
	}
	id, err := memory.CreateBucket(client.Context(), bucket.Bucket, false)
	if err != nil {
		t.Fatal(err)
	}
	bucket.BucketID = id
	if err := model.Save(client.Context(), &bucket); err != nil {
		t.Fatal(err)
	}
	if err := memory.SeedObject(bucket.Bucket, "hello.txt", models.StorageQuotaBytes-10); err != nil {
		t.Fatal(err)
	}

	client.ActingAs(&user).Upload("/storage/"+bucket.Bucket+"/uploads", nil, webtest.File{
		Field: "file", Name: "hello.txt", Content: []byte("hello"),
	}).AssertStatus(409)

	client.ActingAs(&user).Upload("/storage/"+bucket.Bucket+"/uploads", nil, webtest.File{
		Field: "file", Name: "new.txt", Content: make([]byte, 100),
	}).AssertStatus(413)

	client.ActingAs(&user).Upload("/storage/"+bucket.Bucket+"/uploads", nil, webtest.File{
		Field: "file", Name: "ok.txt", Content: []byte("hello"),
	}).AssertOK().AssertSee(`"ok":true`)

	if size, ok := memory.ObjectSize(bucket.Bucket, "ok.txt"); !ok || size != 5 {
		t.Fatalf("expected uploaded file with 5 bytes, got size=%d exists=%v", size, ok)
	}
}

func TestUploadNeverOverwritesExistingFile(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/storage/buckets", url.Values{"name": {"docs"}}).AssertRedirect("/storage")
	full := fmt.Sprintf("u%d-docs", user.ID)

	client.ActingAs(&user).Upload("/storage/"+full+"/uploads", url.Values{"folder": {"reports"}}, webtest.File{
		Field: "file", Name: "annual.txt", Content: []byte("original"),
	}).AssertOK()

	client.ActingAs(&user).Upload("/storage/"+full+"/uploads", url.Values{"folder": {"reports"}}, webtest.File{
		Field: "file", Name: "annual.txt", Content: []byte("overwritten!!"),
	}).AssertStatus(409)

	if size, ok := memory.ObjectSize(full, "reports/annual.txt"); !ok || size != 8 {
		t.Fatalf("expected original file to remain untouched, got size=%d exists=%v", size, ok)
	}
}

func TestConcurrentUploadsSameNameOnlyOneWins(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/storage/buckets", url.Values{"name": {"docs"}}).AssertRedirect("/storage")
	full := fmt.Sprintf("u%d-docs", user.ID)

	statuses := make(chan int, 2)
	for i := 0; i < 2; i++ {
		go func() {
			res := client.ActingAs(&user).Upload("/storage/"+full+"/uploads", nil, webtest.File{
				Field: "file", Name: "race.txt", Content: []byte("abc"),
			})
			statuses <- res.Status
		}()
	}

	first, second := <-statuses, <-statuses
	if (first == 200 && second == 409) || (first == 409 && second == 200) {
		return
	}
	t.Fatalf("expected one upload to succeed and one to conflict, got %d and %d", first, second)
}

func TestRotateCredentialShowsSecretOnce(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).PostJSON("/storage/credentials/rotate", nil).
		AssertOK().AssertSee("secretKey").AssertSee("secret-GKmem")

	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if credential.AccessKey == "" || strings.HasPrefix(credential.AccessKey, "secret-") {
		t.Fatalf("expected only the access key stored, got %q", credential.AccessKey)
	}

	response := client.ActingAs(&user).Get("/storage").AssertOK().
		AssertProp("credential.access_key", credential.AccessKey)
	_ = response
}

func TestToggleBucketPublic(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/storage/buckets", url.Values{
		"name": {"docs"},
	}).AssertRedirect("/storage")

	full := fmt.Sprintf("u%d-docs", user.ID)
	client.ActingAs(&user).From("/storage").Post("/storage/buckets/"+full+"/toggle-public", url.Values{}).
		AssertRedirect("/storage")

	client.ActingAs(&user).Get("/storage").AssertOK().
		AssertProp("buckets.0.public", true)
	if !memory.Public(full) {
		t.Fatal("expected memory bucket to become public")
	}
}

func TestStorageIsolatesBucketsBetweenUsers(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	owner := client.Create(factories.User)
	other := client.Create(factories.User)

	client.ActingAs(&owner).Post("/storage/buckets", url.Values{
		"name": {"private"},
	}).AssertRedirect("/storage")

	full := fmt.Sprintf("u%d-private", owner.ID)
	client.ActingAs(&other).Get("/storage/" + full).AssertStatus(404)
	client.ActingAs(&other).Upload("/storage/"+full+"/uploads", nil, webtest.File{
		Field: "file", Name: "file.txt", Content: []byte("x"),
	}).AssertStatus(404)
}

func TestDownloadURLAndObjectDeletion(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/storage/buckets", url.Values{
		"name":   {"public"},
		"public": {"1"},
	}).AssertRedirect("/storage")
	publicBucket := fmt.Sprintf("u%d-public", user.ID)

	client.ActingAs(&user).PostJSON("/storage/"+publicBucket+"/downloads", map[string]any{
		"path": "folder/file.txt",
	}).AssertOK().AssertSee("files.example.test/folder/file.txt")

	client.ActingAs(&user).Post("/storage/buckets", url.Values{
		"name": {"private"},
	}).AssertRedirect("/storage")
	privateBucket := fmt.Sprintf("u%d-private", user.ID)

	client.ActingAs(&user).PostJSON("/storage/"+privateBucket+"/downloads", map[string]any{
		"path": "folder/file.txt",
	}).AssertOK().AssertSee("sig=get")

	if err := memory.SeedObject(privateBucket, "folder/a.txt", 1); err != nil {
		t.Fatal(err)
	}
	if err := memory.SeedObject(privateBucket, "folder/b.txt", 1); err != nil {
		t.Fatal(err)
	}
	client.ActingAs(&user).PostJSON("/storage/"+privateBucket+"/delete-object", map[string]any{
		"path": "folder", "folder": true,
	}).AssertOK().AssertSee("ok")
	if memory.HasObject(privateBucket, "folder/a.txt") || memory.HasObject(privateBucket, "folder/b.txt") {
		t.Fatal("expected folder objects to be deleted")
	}
}

func TestStorageRejectsTraversal(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).Post("/storage/buckets", url.Values{
		"name": {"files"},
	}).AssertRedirect("/storage")
	full := fmt.Sprintf("u%d-files", user.ID)

	client.ActingAs(&user).Upload("/storage/"+full+"/uploads", url.Values{"folder": {"../escape"}}, webtest.File{
		Field: "file", Name: "file.txt", Content: []byte("x"),
	}).AssertStatus(400)

	client.ActingAs(&user).Upload("/storage/"+full+"/uploads", nil, webtest.File{
		Field: "file", Name: ".", Content: []byte("x"),
	}).AssertStatus(400)

	client.ActingAs(&user).PostJSON("/storage/"+full+"/downloads", map[string]any{
		"path": "folder/..",
	}).AssertStatus(400)
}

func TestRevokeCredentialRemovesKey(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	services.From(client.Context()).Storage = memory
	user := client.Create(factories.User)

	client.ActingAs(&user).PostJSON("/storage/credentials/rotate", nil).AssertOK()

	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if !memory.HasKey(credential.AccessKey) {
		t.Fatal("expected rotated key to exist")
	}

	client.ActingAs(&user).PostJSON("/storage/credentials/revoke", nil).
		AssertOK().AssertSee("ok")

	if memory.HasKey(credential.AccessKey) {
		t.Fatal("expected revoked key to be deleted")
	}
	_, err = model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if !db.IsNotFound(err) {
		t.Fatalf("expected credential record to be deleted, got %v", err)
	}
}
