package store

import "context"

func (s *Store) DrawDone(ctx context.Context) (bool, error) {
	var done bool
	err := s.DB.QueryRow(ctx, `SELECT draw_done FROM settings WHERE id = 1`).Scan(&done)
	return done, err
}