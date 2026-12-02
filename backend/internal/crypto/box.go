package crypto

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"io"
)

type Box struct{ gcm cipher.AEAD }

func New(hexKey string) (*Box, error) {
	key, err := hex.DecodeString(hexKey)
	if err != nil || len(key) != 32 {
		return nil, errors.New("ASSIGN_KEY must be 64 hex characters (32 bytes)")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	return &Box{gcm: gcm}, nil
}

// aad binds a ciphertext to its owner so rows can't be swapped between users.
func (b *Box) Seal(plain, aad []byte) []byte {
	nonce := make([]byte, b.gcm.NonceSize())
	if _, err := io.ReadFull(rand.Reader, nonce); err != nil {
		panic(err)
	}
	return b.gcm.Seal(nonce, nonce, plain, aad)
}

func (b *Box) Open(ct, aad []byte) ([]byte, error) {
	ns := b.gcm.NonceSize()
	if len(ct) < ns {
		return nil, errors.New("ciphertext too short")
	}
	return b.gcm.Open(nil, ct[:ns], ct[ns:], aad)
}