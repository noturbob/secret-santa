package handlers

import "net/http"

func (h *H) Questions(w http.ResponseWriter, r *http.Request) {
	qs, err := h.Store.Questions(r.Context())
	if err != nil {
		serverErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, qs)
}