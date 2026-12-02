package config

import (
	"log"
	"os"
)

type Config struct {
	Port          string
	DatabaseURL   string
	JWTSecret     string
	AssignKey     string
	AllowedOrigin string
	CookieSecure  bool
}

func Load() Config {
	c := Config{
		Port:          get("PORT", "8080"),
		DatabaseURL:   must("DATABASE_URL"),
		JWTSecret:     must("JWT_SECRET"),
		AssignKey:     must("ASSIGN_KEY"),
		AllowedOrigin: get("ALLOWED_ORIGIN", "http://localhost:3000"),
		CookieSecure:  get("COOKIE_SECURE", "false") == "true",
	}
	if len(c.JWTSecret) < 32 {
		log.Fatal("JWT_SECRET must be at least 32 characters")
	}
	return c
}

func get(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func must(key string) string {
	v := os.Getenv(key)
	if v == "" {
		log.Fatalf("missing required env var %s", key)
	}
	return v
}