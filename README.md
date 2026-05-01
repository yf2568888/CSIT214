# FlyDreamAir

CSIT214 Group T2 project: customer & flight booking system for FlyDreamAir.

## Layout

- `cmd/server/` — Go HTTP server entry point
- `internal/` — backend packages (handler, service, model, storage)
- `web/` — React frontend (separate `package.json`)

## Run

Backend:

```
go run ./cmd/server
```

Frontend:

```
cd web
npm install
npm start
```
