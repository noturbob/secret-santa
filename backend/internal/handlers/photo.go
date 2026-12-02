package handlers

import (
	"io"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
)

func (h *H) PutPhoto(w http.ResponseWriter, r *http.Request) {
	u := h.current(w, r)
	if u == nil {
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, 2<<20)
	data, err := io.ReadAll(r.Body)
	if err != nil {
		writeErr(w, http.StatusRequestEntityTooLarge, "photo is too large (max 2 MB)")
		return
	}
	ct := http.DetectContentType(data)
	if ct != "image/webp" && ct != "image/jpeg" && ct != "image/png" {
		writeErr(w, http.StatusUnsupportedMediaType, "please upload a JPEG, PNG or WebP image")
		return
	}
	if err := h.Store.SetPhoto(r.Context(), u.ID, data, ct); err != nil {
		serverErr(w, err)
		return
	}
	complete, err := h.Store.RefreshComplete(r.Context(), u.ID)
	if err != nil {
		serverErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true, "profile_complete": complete})
}

func (h *H) GetPhoto(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(chi.URLParam(r, "id"))
	if err != nil {
		writeErr(w, http.StatusBadRequest, "bad id")
		return
	}
	data, ct, err := h.Store.Photo(r.Context(), id)
	if err != nil {
		serverErr(w, err)
		return
	}
	if data == nil {
		writeErr(w, http.StatusNotFound, "no photo")
		return
	}
	// The URL carries ?v=<timestamp>, so a long cache lifetime is safe.
	w.Header().Set("Content-Type", ct)
	w.Header().Set("Cache-Control", "private, max-age=31536000, immutable")
	w.Write(data)
}