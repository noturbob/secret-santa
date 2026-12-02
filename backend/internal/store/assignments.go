package store

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
)

var ErrAlreadyDrawn = errors.New("draw already done")

// SaveDraw flips draw_done and stores every sealed pairing in one transaction.
// The conditional UPDATE makes a second draw impossible, even under a race.
func (s *Store) SaveDraw(ctx context.Context, sealed map[int][]byte) error {
	tx, err := s.DB.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)

	tag, err := tx.Exec(ctx,
		`UPDATE settings SET draw_done = true, draw_at = now() WHERE id = 1 AND draw_done = false`)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrAlreadyDrawn
	}
	for giver, ct := range sealed {
		if _, err := tx.Exec(ctx,
			`INSERT INTO assignments (giver_id, receiver_enc) VALUES ($1, $2)`, giver, ct); err != nil {
			return err
		}
	}
	return tx.Commit(ctx)
}

func (s *Store) Assignment(ctx context.Context, giverID int) ([]byte, error) {
	var ct []byte
	err := s.DB.QueryRow(ctx, `SELECT receiver_enc FROM assignments WHERE giver_id = $1`, giverID).Scan(&ct)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, nil
	}
	return ct, err
}