package handlers

import (
	"errors"
	"log/slog"
	"net/http"
	"strconv"

	"secret-santa-api/internal/draw"
	"secret-santa-api/internal/store"
)

// Status is open to every logged-in user: it powers the lobby.
func (h *H) Status(w http.ResponseWriter, r *http.Request) {
	users, err := h.Store.Statuses(r.Context())
	if err != nil {
		serverErr(w, err)
		return
	}
	done, err := h.Store.DrawDone(r.Context())
	if err != nil {
		serverErr(w, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"users": users, "draw_done": done})
}

// Draw never returns or logs the pairings, only {ok: true}.
func (h *H) Draw(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	done, err := h.Store.DrawDone(ctx)
	if err != nil {
		serverErr(w, err)
		return
	}
	if done {
		writeErr(w, http.StatusConflict, "the draw has already happened")
		return
	}
	users, err := h.Store.Statuses(ctx)
	if err != nil {
		serverErr(w, err)
		return
	}
	ids := make([]int, 0, len(users))
	for _, u := range users {
		if !u.Complete {
			writeErr(w, http.StatusBadRequest, u.Name+" hasn't finished their profile yet")
			return
		}
		ids = append(ids, u.ID)
	}
	pairs, err := draw.Cycle(ids)
	if err != nil {
		writeErr(w, http.StatusBadRequest, err.Error())
		return
	}
	sealed := make(map[int][]byte, len(pairs))
	for giver, receiver := range pairs {
		sealed[giver] = h.Box.Seal([]byte(strconv.Itoa(receiver)), []byte(strconv.Itoa(giver)))
	}
	if err := h.Store.SaveDraw(ctx, sealed); err != nil {
		if errors.Is(err, store.ErrAlreadyDrawn) {
			writeErr(w, http.StatusConflict, "the draw has already happened")
			return
		}
		serverErr(w, err)
		return
	}
	slog.Info("draw complete", "participants", len(ids))
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}