package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/joho/godotenv"

	"secret-santa-api/internal/config"
	sscrypto "secret-santa-api/internal/crypto"
	"secret-santa-api/internal/db"
	"secret-santa-api/internal/handlers"
	"secret-santa-api/internal/server"
	"secret-santa-api/internal/store"
)

func main() {
	_ = godotenv.Load()
	slog.SetDefault(slog.New(slog.NewJSONHandler(os.Stdout, nil)))
	cfg := config.Load()
	ctx := context.Background()

	if err := db.Migrate(cfg.DatabaseURL); err != nil {
		fatal("migrations failed", err)
	}
	pool, err := db.Connect(ctx, cfg.DatabaseURL)
	if err != nil {
		fatal("database connection failed", err)
	}
	defer pool.Close()

	box, err := sscrypto.New(cfg.AssignKey)
	if err != nil {
		fatal("bad ASSIGN_KEY", err)
	}

	h := &handlers.H{
		Store:  store.New(pool),
		Box:    box,
		Secret: []byte(cfg.JWTSecret),
		Secure: cfg.CookieSecure,
	}
	srv := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           server.New(h, cfg.AllowedOrigin),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       120 * time.Second,
	}

	go func() {
		slog.Info("listening", "port", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			fatal("server error", err)
		}
	}()

	stop := make(chan os.Signal, 1)
	signal.Notify(stop, syscall.SIGINT, syscall.SIGTERM)
	<-stop

	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	_ = srv.Shutdown(shutdownCtx)
	slog.Info("bye")
}

func fatal(msg string, err error) {
	slog.Error(msg, "err", err)
	os.Exit(1)
}