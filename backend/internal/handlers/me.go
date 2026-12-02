package handlers

import (
	"net/http"

	"secret-santa-api/internal/middleware"
	"secret-santa-api/internal/models"
)

// current loads the logged-in user; on failure it has already written the response.
func (h *H) current(w http.ResponseWriter, r *http.Request) *models.User {
	u, err := h.Store.UserByID(r.Context(), middleware.Claims(r).UserID)
	if err != nil {
		serverErr(w, err)
		return nil
	}
	if u == nil {
		writeErr(w, http.StatusUnauthorized, "unauthorized")
		return nil
	}
	return u
}

func (h *H) Me(w http.ResponseWriter, r *http.Request) {
	if u := h.current(w, r); u != nil {
		writeJSON(w, http.StatusOK, toMe(u))
	}
}