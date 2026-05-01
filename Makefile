APP := flydreamair
PKG := ./cmd/server
BIN := bin
DIST := internal/static/dist

.PHONY: dev build-frontend build-amd64 build-arm64 build-all clean tidy

# Local dev: run the backend with a stub UI; front-end runs separately via `npm run dev`.
dev:
	go run $(PKG)

# Compile the React + Vite UI into the directory the Go embed reads from.
# After vite empties the directory, restore the .gitkeep so git keeps tracking it.
build-frontend:
	cd web && npm install --no-audit --no-fund --silent && npm run build
	@touch $(DIST)/.gitkeep

build-amd64: build-frontend
	mkdir -p $(BIN)
	GOOS=linux GOARCH=amd64 CGO_ENABLED=0 \
		go build -trimpath -ldflags="-s -w" -o $(BIN)/$(APP)-linux-amd64 $(PKG)

build-arm64: build-frontend
	mkdir -p $(BIN)
	GOOS=linux GOARCH=arm64 CGO_ENABLED=0 \
		go build -trimpath -ldflags="-s -w" -o $(BIN)/$(APP)-linux-arm64 $(PKG)

build-all: build-amd64 build-arm64
	@echo "Built:"
	@ls -lh $(BIN)/$(APP)-linux-amd64 $(BIN)/$(APP)-linux-arm64

clean:
	rm -rf $(BIN)
	find $(DIST) -mindepth 1 ! -name '.gitkeep' -exec rm -rf {} +

tidy:
	go mod tidy
