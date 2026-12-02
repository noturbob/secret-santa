package store

import (
	"context"

	"github.com/jackc/pgx/v5"

	"secret-santa-api/internal/models"
)

func (s *Store) Questions(ctx context.Context) ([]models.Question, error) {
	rows, err := s.DB.Query(ctx, `SELECT id, position, prompt FROM questions ORDER BY position`)
	if err != nil {
		return nil, err
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[models.Question])
}