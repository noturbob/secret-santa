package main

import (
	"context"
	"crypto/rand"
	"fmt"
	"log"
	"math/big"

	"github.com/joho/godotenv"

	"secret-santa-api/internal/auth"
	"secret-santa-api/internal/config"
	"secret-santa-api/internal/db"
	"secret-santa-api/internal/store"
)

const alphabet = "abcdefghjkmnpqrstuvwxyz23456789" // no look-alike characters

func password(n int) string {
	b := make([]byte, n)
	for i := range b {
		x, err := rand.Int(rand.Reader, big.NewInt(int64(len(alphabet))))
		if err != nil {
			log.Fatal(err)
		}
		b[i] = alphabet[x.Int64()]
	}
	return string(b)
}

func main() {
	_ = godotenv.Load()
	cfg := config.Load()
	ctx := context.Background()

	if err := db.Migrate(cfg.DatabaseURL); err != nil {
		log.Fatal(err)
	}
	pool, err := db.Connect(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatal(err)
	}
	defer pool.Close()
	st := store.New(pool)

	people := []struct{ name, role string }{
		{"Anushka", "member"}, {"Christina", "member"}, {"Jhanvi", "member"},
		{"Bobby", "admin"}, {"Karthik", "member"}, {"Kaira", "member"},
	}
	fmt.Println("Passwords are shown once. Hand them out personally:")
	for _, p := range people {
		pw := password(10)
		hash, err := auth.Hash(pw)
		if err != nil {
			log.Fatal(err)
		}
		created, err := st.CreateUser(ctx, p.name, p.role, hash)
		if err != nil {
			log.Fatal(err)
		}
		if created {
			fmt.Printf("  %-10s %s\n", p.name, pw)
		} else {
			fmt.Printf("  %-10s (already exists, unchanged)\n", p.name)
		}
	}
}