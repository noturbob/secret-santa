package handlers

import (
	"net/http"
	"strings"

	"secret-santa-api/internal/auth"
	"secret-santa-api/internal/middleware"
	"secret-santa-api/internal/models"
)

// Verified against when the name is unknown, so timing doesn't reveal valid names.
var dummyHash, _ = auth.Hash("not-a-real-password")

type meDTO struct {
	ID              int    `json:"id"`
	Name            string `json:"name"`
	Role            string `json:"role"`
	Address         string `json:"address"`
	Budget          int    `json:"budget"`
	ProfileComplete bool   `json:"profile_complete"`
	HasPhoto        bool   `json:"has_photo"`
	PhotoV          int64  `json:"photo_v"`
}

func toMe(u *models.User) meDTO {
	return meDTO{u.ID, u.Name, u.Role, u.Address, u.Budget, u.ProfileComplete, u.HasPhoto, u.PhotoV()}
}

func (h *H) Login(w http.ResponseWriter, r *http.Request) {
	var in struct {
		Name     string `json:"name"`
		Password string `json:"password"`
	}
	if !decode(w, r, &in) {
		return
	}
	u, err := h.Store.UserByName(r.Context(), strings.TrimSpace(in.Name))
	if err != nil {
		serverErr(w, err)
		return
	}
	hash := dummyHash
	if u != nil {
		hash = u.PasswordHash
	}
	ok := auth.Verify(in.Password, hash)
	if u == nil || !ok {
		writeErr(w, http.StatusUnauthorized, "wrong name or password")
		return
	}
	token, err := auth.Sign(h.Secret, u.ID, u.Role)
	if err != nil {
		serverErr(w, err)
		return
	}
	http.SetCookie(w, &http.Cookie{
		Name: middleware.CookieName, Value: token, Path: "/",
		HttpOnly: true, Secure: h.Secure, SameSite: http.SameSiteLaxMode,
		MaxAge: 7 * 24 * 3600,
	})
	writeJSON(w, http.StatusOK, toMe(u))
}

func (h *H) Logout(w http.ResponseWriter, r *http.Request) {
	http.SetCookie(w, &http.Cookie{
		Name: middleware.CookieName, Value: "", Path: "/",
		HttpOnly: true, Secure: h.Secure, SameSite: http.SameSiteLaxMode, MaxAge: -1,
	})
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}