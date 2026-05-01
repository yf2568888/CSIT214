package main

import (
	"log"
	"net/http"
	"os"

	"github.com/FrankoonG/CSIT214/internal/handler"
)

func main() {
	addr := os.Getenv("ADDR")
	if addr == "" {
		addr = ":8080"
	}

	mux := http.NewServeMux()
	mux.HandleFunc("/api/health", handler.Health)

	log.Printf("flydreamair backend listening on %s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatal(err)
	}
}
