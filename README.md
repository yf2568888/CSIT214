# FlyDreamAir

CSIT214 Group T2 project: customer & flight booking system for FlyDreamAir.

## Layout

- `cmd/server/` — Go HTTP server entry point (also serves the embedded UI bundle)
- `internal/handler/` — HTTP handlers (e.g. `/api/health`)
- `internal/service/`, `internal/model/`, `internal/storage/` — backend packages (placeholders)
- `internal/static/` — embed point for the React production bundle (`internal/static/dist/`)
- `web/` — React + TypeScript frontend (Vite, separate `package.json`)

## Develop

Run the backend on `:8080` and the front-end dev server on `:5173` separately. The Vite dev server proxies `/api/*` to the backend.

```
# Terminal A — backend
go run ./cmd/server

# Terminal B — frontend
cd web && npm install && npm run dev
```

## Build a single Linux binary (front-end + back-end in one file)

`make build-all` produces two self-contained binaries that embed the React bundle and serve it on `:8080`:

```
make build-all
# → bin/flydreamair-linux-amd64
# → bin/flydreamair-linux-arm64
```

Targets:

| Target | What it does |
|---|---|
| `make dev` | `go run ./cmd/server` (UI bundle is empty in dev mode — use the Vite dev server instead) |
| `make build-frontend` | `npm install && npm run build` — writes the bundle to `internal/static/dist/` |
| `make build-amd64` | Builds Linux amd64 binary into `bin/flydreamair-linux-amd64` |
| `make build-arm64` | Builds Linux arm64 binary into `bin/flydreamair-linux-arm64` |
| `make build-all` | Both Linux binaries |
| `make clean` | Removes `bin/` and the contents of `internal/static/dist/` (keeps `.gitkeep`) |

To run a built binary on Linux:

```
./flydreamair-linux-amd64
# listens on :8080, serves both the API and the UI from a single port
ADDR=:9000 ./flydreamair-linux-amd64
# override the listen address
```
