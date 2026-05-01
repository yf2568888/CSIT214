package main

import (
	"bytes"
	"io/fs"
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/FrankoonG/CSIT214/internal/handler"
	"github.com/FrankoonG/CSIT214/internal/static"
)

func main() {
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = ":8080"
	}

	basePath := normaliseBasePath(os.Getenv("BASE_PATH"))

	uiFS := static.FS()
	apiMux := http.NewServeMux()
	apiMux.HandleFunc("/api/health", handler.Health)
	apiHandler := http.Handler(apiMux)
	uiHandler := spa(uiFS, basePath)

	root := http.NewServeMux()
	if basePath == "" {
		root.Handle("/api/", apiHandler)
		root.Handle("/", uiHandler)
	} else {
		// Mount everything under the configured base path so the same image
		// works behind a reverse proxy that forwards /<base>/* to us.
		prefix := basePath
		root.Handle(prefix+"/api/", http.StripPrefix(prefix, apiHandler))
		root.Handle(prefix+"/", http.StripPrefix(prefix, uiHandler))
		// Polite redirect for the bare prefix without a trailing slash.
		root.HandleFunc(prefix, func(w http.ResponseWriter, r *http.Request) {
			http.Redirect(w, r, prefix+"/", http.StatusMovedPermanently)
		})
	}

	log.Printf("flydreamair backend listening on %s (base path=%q)", addr, basePathOrRoot(basePath))
	if err := http.ListenAndServe(addr, root); err != nil {
		log.Fatal(err)
	}
}

func normaliseBasePath(p string) string {
	p = strings.TrimSpace(p)
	if p == "" || p == "/" {
		return ""
	}
	if !strings.HasPrefix(p, "/") {
		p = "/" + p
	}
	return strings.TrimRight(p, "/")
}

func basePathOrRoot(p string) string {
	if p == "" {
		return "/"
	}
	return p + "/"
}

var baseHrefPattern = regexp.MustCompile(`(?i)<base\s+href="[^"]*"\s*/?>`)

// spa serves files from the embedded UI bundle and falls back to index.html for
// client-side routes. The base path is rewritten in index.html on every read so
// the SPA's <base href> matches how the bundle is actually mounted.
func spa(uiFS fs.FS, basePath string) http.Handler {
	fileServer := http.FileServer(http.FS(uiFS))
	baseHref := basePathOrRoot(basePath)
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			http.NotFound(w, r)
			return
		}
		path := strings.TrimPrefix(r.URL.Path, "/")
		if path == "" || path == "index.html" {
			serveIndex(w, uiFS, baseHref)
			return
		}
		if _, err := fs.Stat(uiFS, path); err != nil {
			serveIndex(w, uiFS, baseHref)
			return
		}
		fileServer.ServeHTTP(w, r)
	})
}

func serveIndex(w http.ResponseWriter, uiFS fs.FS, baseHref string) {
	body, err := fs.ReadFile(uiFS, "index.html")
	if err != nil {
		http.Error(w, "UI bundle not built — run `make build-frontend` first", http.StatusNotFound)
		return
	}
	rewritten := baseHrefPattern.ReplaceAll(body, []byte(`<base href="`+baseHref+`" />`))
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	_, _ = bytes.NewReader(rewritten).WriteTo(w)
}
