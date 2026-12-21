package ai

import (
	"context"
	"errors"
	"net/url"
	"slices"
	"sort"
	"strconv"
	"strings"
	"time"

	"go.laravel.com/crypt"
	"go.laravel.com/httpclient"

	"app/models"
)

const maxKeyHintLength = 4

// EncryptKey encrypts a provider API key for storage at rest.
func EncryptKey(ctx context.Context, key string) (string, error) {
	return crypt.EncryptString(ctx, key)
}

// DecryptKey decrypts a stored provider API key.
func DecryptKey(ctx context.Context, encrypted string) (string, error) {
	return crypt.DecryptString(ctx, encrypted)
}

// KeyHint returns the masked key shown in the admin UI.
func KeyHint(key string) string {
	if key == "" {
		return ""
	}
	if len(key) > maxKeyHintLength {
		return "••••" + key[len(key)-maxKeyHintLength:]
	}
	return strings.Repeat("•", len(key))
}

// NormalizeBaseURL trims a provider base URL and rejects anything that is not
// a plain http or https endpoint.
func NormalizeBaseURL(raw string) (string, error) {
	parsed, err := url.Parse(strings.TrimSpace(raw))
	if err != nil || (parsed.Scheme != "http" && parsed.Scheme != "https") || parsed.Host == "" {
		return "", errors.New("The base URL must be a valid http or https URL.")
	}
	if parsed.User != nil {
		return "", errors.New("The base URL must not include credentials.")
	}
	if parsed.RawQuery != "" || parsed.Fragment != "" {
		return "", errors.New("The base URL must not include a query or fragment.")
	}

	parsed.Path = strings.TrimRight(parsed.Path, "/")
	return parsed.String(), nil
}

// FetchModels asks the provider for its model identifiers.
func FetchModels(ctx context.Context, providerType, baseURL, apiKey string) ([]string, error) {
	var body providerModels
	var err error
	if providerType == models.AIProviderAnthropic {
		client := anthropicClient(baseURL, apiKey, 15*time.Second)
		err = client.Get(ctx, "v1/models", nil, &body)
	} else {
		client := openAIClient(baseURL, apiKey, 15*time.Second)
		err = client.Get(ctx, "models", nil, &body)
	}
	if err != nil {
		var statusErr *httpclient.StatusError
		if errors.As(err, &statusErr) {
			return nil, errors.New("provider returned HTTP " + strconv.Itoa(statusErr.Response.Status))
		}
		var connectionErr *httpclient.ConnectionError
		if errors.As(err, &connectionErr) {
			return nil, errors.New("could not reach the provider")
		}
		return nil, errors.New("provider returned an invalid model list")
	}

	seen := map[string]bool{}
	ids := []string{}
	for _, model := range body.Data {
		addModel(&ids, seen, model.ID)
	}
	for _, model := range body.Models {
		addModel(&ids, seen, model.ID)
		addModel(&ids, seen, model.Name)
		addModel(&ids, seen, model.Model)
	}
	sort.Strings(ids)

	return slices.Clip(ids), nil
}

func addModel(ids *[]string, seen map[string]bool, id string) {
	id = strings.TrimSpace(id)
	if id == "" || seen[id] {
		return
	}
	seen[id] = true
	*ids = append(*ids, id)
}

type providerModels struct {
	Data []struct {
		ID string `json:"id"`
	} `json:"data"`
	Models []struct {
		ID    string `json:"id"`
		Name  string `json:"name"`
		Model string `json:"model"`
	} `json:"models"`
}
