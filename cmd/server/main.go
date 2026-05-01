package main

import (
	"io/fs"
	"log"
	"net/http"
	"os"
	"strings"

	"github.com/FrankoonG/CSIT214/internal/handler"
	"github.com/FrankoonG/CSIT214/internal/static"
)

func main() {
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = ":8080"
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", handler.Health)
	mux.Handle("/", spa(static.FS()))

	log.Printf("flydreamair backend listening on %s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatal(err)
	}
}

// spa serves files from the embedded UI bundle and falls back to index.html for
// client-side routes. Requests under /api/* are rejected here so they can be
// handled by API routes registered before this catch-all.
func spa(uiFS fs.FS) http.Handler {
	fileServer := http.FileServer(http.FS(uiFS))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			http.NotFound(w, r)
			return
		}
		path := strings.TrimPrefix(r.URL.Path, "/")
		if path == "" {
			path = "index.html"
		}
		if _, err := fs.Stat(uiFS, path); err != nil {
			indexFile, err := fs.ReadFile(uiFS, "index.html")
			if err != nil {
				http.Error(w, "UI bundle not built — run `make build-frontend` first", http.StatusNotFound)
				return
			}
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			_, _ = w.Write(indexFile)
			return
		}
		fileServer.ServeHTTP(w, r)
	})
}
