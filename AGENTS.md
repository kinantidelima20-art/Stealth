# Laravel for Go Application

This is a full-stack Laravel for Go application with an Inertia + React + TypeScript + Tailwind frontend.

## Project Layout

- `bootstrap/app.go` — Application options (`bootstrap.Options()`), routes, middleware, database drivers, migrations, seeders, commands, schedule, listeners, jobs, and services.
- `routes/` — Route definitions (`web.go`, `api.go`, `channels.go`).
- `handlers/` — Request handler packages organized by resource.
- `models/` — Database models (and `CurrentUser`).
- `services/` — Application services built in `services.New` and accessed via `services.From(ctx)`.
- `commands/` — Console commands and scheduled tasks.
- `jobs/` — Queued jobs.
- `events/` & `listeners/` — Application events and listeners.
- `database/` — Migrations, seeders, and factories.
- `resources/js/pages/` — Inertia React page components.
- `tests/feature/` — Feature and direct component tests using `tests.New(t)`.

## Commands

- Run tests: `go test ./...` (filter by name, e.g. `go test ./tests/feature -run Posts`)
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `go run . <command>` if the `laravel` CLI is not installed
- Vet Go: `go vet ./...`
- Format Go: `gofmt -w .`
- Typecheck frontend: `npm run types:check`
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Format frontend files: `npx prettier --write <files>` (check: `npx prettier --check .`)
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)

## Deployment

Production runs on this VPS (`nazxf`) with Docker Compose and is served at <https://nazxf.my.id>.

**Every change must be deployed to that domain before you report it as finished.** A local build, a passing type check, or a commit is not "done" on its own — the live site has to serve it.

After changing frontend code, CSS, backend code, assets, config, or migrations:

1. Verify first (`npm run types:check`, `npx vp check`, and `go test ./...` when Go is available).
2. Run `./scripts/deploy.sh`. It rebuilds the `app` and `ssr` images from the current working tree, recreates only those two containers, waits for `http://127.0.0.1:8000/up`, and prints the public status plus the served `/build/assets/app-*.css` hash.
3. Confirm the printed CSS hash changed for UI work, then state the deployment result to the user.

Notes:

- `docker compose` requires `--env-file deploy/.env`; the script already passes it.
- Traefik, Postgres, and Redis are not recreated by the script.
- Roll back by reverting the change and running `./scripts/deploy.sh` again (images are tagged `:local`, so the rebuild is the rollback).
- `.dockerignore` excludes `public/build`, `bootstrap/ssr`, and `node_modules`; the images are always built from source inside Docker.

## Conventions

- The application UI must be in English. All user-visible text — pages, components, labels, table headings, empty states, and meter/tooltip copy — is written in English; do not add Indonesian or other-language UI copy. (Replies to the user in chat may be in Indonesian.)
- Check the installed framework docs first. Never guess Laravel for Go APIs from Laravel PHP or other Go frameworks—use the `writing-laravel-go-apps` skill to locate and read the exact Markdown docs for the installed `go.laravel.com` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's authorization policy alongside the model (or in `policies/` if the project uses one), and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`Index`, `Show`, `Create`, `Store`, `Edit`, `Update`, `Destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler package rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Go. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious _why_, never to narrate what the code does.
- Format JavaScript/TypeScript/CSS/JSON/HTML/Markdown/YAML with Prettier: after creating or editing any such file, run `npx prettier --write <file>`. Keep `npx prettier --check .` clean. Config lives in `.prettierrc` (semicolons, single quotes, tabWidth 2); generated output is listed in `.prettierignore`. Prettier does not format Go — use `gofmt -w <file>` for Go instead. Formatting only: never change logic to satisfy the formatter.
- `vp check` also reports formatting, but its style conflicts with Prettier's. Treat Prettier as the formatting source of truth; do not run `vp check --fix` for formatting (use it for lint/type errors). If `vp check` fails only on formatting, note it and move on.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`client.Get`, `client.Post`, etc.) with subsystem fakes (`queuetest.New`, `mailtest.New`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Verify changes with real tests rather than throwaway scripts, and do not test framework behavior itself.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-go-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Go style.
- `database-and-models` — Models, queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`r.Validate`), query structs (`r.Query`), `validation.For` rules, and custom rules.
- `auth-and-authorization` — Session/request authentication, `models.CurrentUser`, `auth.Ability` policies, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-go-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + React + TypeScript pages, forms, shared props, and Vite Plus assets.
- `upgrading-laravel-go` — Upgrading `go.laravel.com` to the latest release and applying applicable changes from the bundled `docs/upgrade.md`.
