package draw

import (
	"crypto/rand"
	"errors"
	"math/big"
)

// Cycle shuffles ids (Fisher-Yates with crypto/rand) and links them in a ring:
// each person gives to the next one in the shuffled order. This guarantees
// nobody draws themselves and everyone gives and receives exactly once.
func Cycle(ids []int) (map[int]int, error) {
	n := len(ids)
	if n < 2 {
		return nil, errors.New("need at least 2 participants")
	}
	s := append([]int(nil), ids...)
	for i := n - 1; i > 0; i-- {
		j, err := rand.Int(rand.Reader, big.NewInt(int64(i+1)))
		if err != nil {
			return nil, err
		}
		s[i], s[j.Int64()] = s[j.Int64()], s[i]
	}
	pairs := make(map[int]int, n)
	for i := range s {
		pairs[s[i]] = s[(i+1)%n]
	}
	return pairs, nil
}