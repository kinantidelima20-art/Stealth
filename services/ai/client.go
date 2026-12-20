package ai

import (
	"io"
	"net/http"
	"os"
	"strings"
	"time"

	anthropic "github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
	openai "github.com/openai/openai-go/v4"
	openaiopt "github.com/openai/openai-go/v4/option"

	"go.laravel.com/httpclient"
)

// providerDoer lets the official SDKs send through the framework's HTTP
// client, so fakes, retries, logging and StatusError mapping keep working.
type providerDoer struct {
	client *httpclient.Client
}

func (d providerDoer) Do(req *http.Request) (*http.Response, error) {
	client := d.client
	for name, values := range req.Header {
		client = client.Header(name, strings.Join(values, ", "))
	}
	if req.Body != nil && req.Body != http.NoBody {
		body, err := io.ReadAll(req.Body)
		_ = req.Body.Close()
		if err != nil {
			return nil, err
		}
		client = client.Body(body, req.Header.Get("Content-Type"))
	}

	return client.Stream(req.Context(), req.Method, req.URL.String())
}

// providerHTTPClient builds the framework client behind one provider call. It
// owns retries and timeouts; the SDKs run with retries disabled.
func providerHTTPClient(timeout time.Duration, auth func(*httpclient.Client) *httpclient.Client) *httpclient.Client {
	client := httpclient.Timeout(timeout).
		AcceptJSON().
		Retry(3, 500*time.Millisecond, time.Second).
		RetryWhen(retryableProviderError)
	if auth != nil {
		client = auth(client)
	}

	return client
}

func openAIClient(baseURL, apiKey string, timeout time.Duration) openai.Client {
	var auth func(*httpclient.Client) *httpclient.Client
	if apiKey != "" {
		auth = func(c *httpclient.Client) *httpclient.Client { return c.Token(apiKey) }
	}

	return openai.NewClient(append([]openaiopt.RequestOption{
		openaiopt.WithAPIKey(""),
		openaiopt.WithAdminAPIKey(""),
		openaiopt.WithBaseURL(baseURL),
		openaiopt.WithMaxRetries(0),
		openaiopt.WithHTTPClient(providerDoer{client: providerHTTPClient(timeout, auth)}),
	}, neutralOpenAIEnv()...)...)
}

// neutralOpenAIEnv clears the credentials NewClient picks up from the process
// environment, which would otherwise leak into a provider's requests.
func neutralOpenAIEnv() []openaiopt.RequestOption {
	opts := []openaiopt.RequestOption{
		openaiopt.WithOrganization(""),
		openaiopt.WithHeaderDel("OpenAI-Organization"),
		openaiopt.WithProject(""),
		openaiopt.WithHeaderDel("OpenAI-Project"),
	}
	for _, line := range strings.Split(os.Getenv("OPENAI_CUSTOM_HEADERS"), "\n") {
		if name, _, ok := strings.Cut(line, ":"); ok {
			opts = append(opts, openaiopt.WithHeaderDel(strings.TrimSpace(name)))
		}
	}

	return opts
}

func anthropicClient(baseURL, apiKey string, timeout time.Duration) anthropic.Client {
	var auth func(*httpclient.Client) *httpclient.Client
	if apiKey != "" {
		auth = func(c *httpclient.Client) *httpclient.Client { return c.Header("x-api-key", apiKey) }
	}

	return anthropic.NewClient(
		option.WithoutEnvironmentDefaults(),
		option.WithBaseURL(strings.TrimSuffix(strings.TrimRight(baseURL, "/"), "/v1")),
		option.WithHeader("anthropic-version", "2023-06-01"),
		option.WithMaxRetries(0),
		option.WithHTTPClient(providerDoer{client: providerHTTPClient(timeout, auth)}),
	)
}
