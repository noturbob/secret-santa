package store

import (
	"context"

	"github.com/jackc/pgx/v5"

	"secret-santa-api/internal/models"
)

func (s *Store) Answers(ctx context.Context, userID int) ([]models.Answer, error) {
	rows, err := s.DB.Query(ctx, `SELECT question_id, answer FROM answers WHERE user_id = $1`, userID)
	if err != nil {
		return nil, err
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[models.Answer])
}

func (s *Store) AnswersWithPrompts(ctx context.Context, userID int) ([]models.QA, error) {
	rows, err := s.DB.Query(ctx, `
		SELECT q.prompt, a.answer
		FROM answers a JOIN questions q ON q.id = a.question_id
		WHERE a.user_id = $1 AND length(trim(a.answer)) > 0
		ORDER BY q.position`, userID)
	if err != nil {
		return nil, err
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[models.QA])
}

func (s *Store) SaveAnswers(ctx context.Context, userID int, answers []models.Answer) error {
	if len(answers) == 0 {
		return nil
	}
	batch := &pgx.Batch{}
	for _, a := range answers {
		batch.Queue(`
			INSERT INTO answers (user_id, question_id, answer) VALUES ($1, $2, $3)
			ON CONFLICT (user_id, question_id) DO UPDATE SET answer = EXCLUDED.answer`,
			userID, a.QuestionID, a.Answer)
	}
	br := s.DB.SendBatch(ctx, batch)
	defer br.Close()
	for range answers {
		if _, err := br.Exec(); err != nil {
			return err
		}
	}
	return nil
}