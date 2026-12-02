package handlers

import (
	"net/http"
	"strings"

	"secret-santa-api/internal/models"
)

func (h *H) GetProfile(w http.ResponseWriter, r *http.Request) {
	u := h.current(w, r)
	if u == nil {
		return
	}
	answers, err := h.Store.Answers(r.Context(), u.ID)
	if err != nil {
		serverErr(w, err)
		return
	}
	if answers == nil {
		answers = []models.Answer{}
	}
	writeJSON(w, http.StatusOK, map[string]any{"address": u.Address, "answers": answers})
}

func (h *H) PutProfile(w http.ResponseWriter, r *http.Request) {
	u := h.current(w, r)
	if u == nil {
		return
	}
	var in struct {
		Address string          `json:"address"`
		Answers []models.Answer `json:"answers"`
	}
	if !decode(w, r, &in) {
		return
	}
	in.Address = strings.TrimSpace(in.Address)
	if len(in.Address) > 500 {
		writeErr(w, http.StatusBadRequest, "address is too long")
		return
	}
	for i := range in.Answers {
		in.Answers[i].Answer = strings.TrimSpace(in.Answers[i].Answer)
		if len(in.Answers[i].Answer) > 600 {
			writeErr(w, http.StatusBadRequest, "an answer is too long")
			return
		}
	}
	ctx := r.Context()
	if err := h.Store.SetAddress(ctx, u.ID, in.Address); err != nil {
		serverErr(w, err)
		return
	}
	if err := h.Store.SaveAnswers(ctx, u.ID, in.Answers); err != nil {
		serverErr(w, err)
		return
	}
	complete, err := h.Store.RefreshComplete(ctx, u.ID)
	if err != nil {
		serverErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]bool{"profile_complete": complete})
}