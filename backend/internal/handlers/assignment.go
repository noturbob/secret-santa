package handlers

import (
	"net/http"
	"strconv"

	"secret-santa-api/internal/models"
)

func (h *H) MyAssignment(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	u := h.current(w, r)
	if u == nil {
		return
	}
	done, err := h.Store.DrawDone(ctx)
	if err != nil {
		serverErr(w, err)
		return
	}
	if !done {
		writeJSON(w, http.StatusOK, map[string]bool{"drawn": false})
		return
	}
	sealed, err := h.Store.Assignment(ctx, u.ID)
	if err != nil {
		serverErr(w, err)
		return
	}
	if sealed == nil {
		writeErr(w, http.StatusNotFound, "no assignment found for you")
		return
	}
	plain, err := h.Box.Open(sealed, []byte(strconv.Itoa(u.ID)))
	if err != nil {
		serverErr(w, err)
		return
	}
	receiverID, err := strconv.Atoi(string(plain))
	if err != nil {
		serverErr(w, err)
		return
	}
	g, err := h.Store.UserByID(ctx, receiverID)
	if err != nil || g == nil {
		serverErr(w, err)
		return
	}
	wishes, err := h.Store.AnswersWithPrompts(ctx, receiverID)
	if err != nil {
		serverErr(w, err)
		return
	}
	if wishes == nil {
		wishes = []models.QA{}
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"drawn": true,
		"giftee": map[string]any{
			"id": g.ID, "name": g.Name, "address": g.Address,
			"budget": g.Budget, "photo_v": g.PhotoV(), "wishes": wishes,
		},
	})
}