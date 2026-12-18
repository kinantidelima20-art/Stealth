package storage_test

import (
	"errors"
	"fmt"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/objstore"
	storagemodule "app/services/storage"
	"app/tests"
)

func TestCreateBucketRollsBackAdapterWhenRecordFails(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	module := storagemodule.New(memory)

	const userID = int64(999999)
	err := module.CreateBucket(client.Context(), userID, "orphan", false)
	if err == nil {
		t.Fatal("expected model create to fail for a missing user")
	}

	full := fmt.Sprintf("u%d-orphan", userID)
	if memory.BucketExists(full) {
		t.Fatal("expected adapter bucket to be rolled back after record failure")
	}
}

func TestRotateCredentialRollsBackKeyAndGrants(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	module := storagemodule.New(memory)
	user := client.Create(factories.User)

	for _, name := range []string{"one", "two"} {
		if err := module.CreateBucket(client.Context(), user.ID, name, false); err != nil {
			t.Fatal(err)
		}
	}

	memory.FailNext("AllowKey", errors.New("grant failed"))
	if _, err := module.RotateCredential(client.Context(), user.ID); err == nil {
		t.Fatal("expected rotation to fail when granting the key fails")
	}

	if memory.KeyCount() != 0 {
		t.Fatalf("expected new key to be cleaned up, got %d keys", memory.KeyCount())
	}
	if memory.GrantCount() != 0 {
		t.Fatalf("expected grants to be cleaned up, got %d grants", memory.GrantCount())
	}
	_, err := model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if !db.IsNotFound(err) {
		t.Fatalf("expected no credential record, got %v", err)
	}
}

func TestRotateCredentialRestoresOldKeyWhenRevokingItFails(t *testing.T) {
	client := tests.New(t)
	memory := objstore.NewMemory()
	module := storagemodule.New(memory)
	user := client.Create(factories.User)

	first, err := module.RotateCredential(client.Context(), user.ID)
	if err != nil {
		t.Fatal(err)
	}

	memory.FailNext("DeleteKey", errors.New("delete old key failed"))
	if _, err := module.RotateCredential(client.Context(), user.ID); err == nil {
		t.Fatal("expected rotation to fail when revoking the previous key fails")
	}

	if !memory.HasKey(first.AccessKey) {
		t.Fatal("expected previous key to remain usable after failed revocation")
	}
	if memory.KeyCount() != 1 {
		t.Fatalf("expected only the previous key to remain, got %d keys", memory.KeyCount())
	}
	credential, err := model.Query[models.StorageCredential]().WhereEq("user_id", user.ID).First(client.Context())
	if err != nil {
		t.Fatal(err)
	}
	if credential.AccessKey != first.AccessKey {
		t.Fatalf("expected credential record restored to %q, got %q", first.AccessKey, credential.AccessKey)
	}
}
