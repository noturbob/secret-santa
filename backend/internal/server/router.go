package server

import (
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	chimw "github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	"github.com/go-chi/httprate"

	"secret-santa-api/internal/handlers"
	mw "secret-santa-api/internal/middleware"
)

func New(h *handlers.H, origin string) http.Handler {
	r := chi.NewRouter()
	r.Use(chimw.RealIP, chimw.Recoverer, mw.Logger, mw.Security, chimw.Compress(5, "application/json"))
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{origin},
		AllowedMethods:   []string{"GET", "POST", "PUT", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	r.Get("/healthz", h.Healthz)
	r.Get("/readyz", h.Readyz)

	r.Route("/api", func(r chi.Router) {
		r.With(httprate.LimitByIP(10, time.Minute)).Post("/auth/login", h.Login)
		r.Post("/auth/logout", h.Logout)

		r.Group(func(r chi.Router) {
			r.Use(mw.Auth(h.Secret))
			r.Get("/me", h.Me)
			r.Get("/me/profile", h.GetProfile)
			r.Put("/me/profile", h.PutProfile)
			r.Put("/me/photo", h.PutPhoto)
			r.Get("/me/assignment", h.MyAssignment)
			r.Get("/questions", h.Questions)
			r.Get("/status", h.Status)
			r.Get("/photos/{id}", h.GetPhoto)
			r.With(mw.Admin).Post("/admin/draw", h.Draw)
		})
	})
	return r
}