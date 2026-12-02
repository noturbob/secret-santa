package handlers

import (
	"context"
	"net/http"
	"time"
)

// Healthz touches nothing. Use it for frequent pings.
func (h *H) Healthz(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("ok"))
}

// Readyz checks the database, which also keeps a serverless DB warm.
func (h *H) Readyz(w http.ResponseWriter, r *http.Request) {
	ctx, cancel := context.WithTimeout(r.Context(), 3*time.Second)
	defer cancel()
	if err := h.Store.DB.Ping(ctx); err != nil {
		http.Error(w, "db unavailable", http.StatusServiceUnavailable)
		return
	}
	w.Write([]byte("ready"))
}