package store

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"secret-santa-api/internal/models"
)

type Store struct{ DB *pgxpool.Pool }

func New(db *pgxpool.Pool) *Store { return &Store{DB: db} }

const userCols = `id, name, role, password_hash, address, photo_updated_at, budget, profile_complete, photo IS NOT NULL`

func scanUser(row pgx.Row) (*models.User, error) {
	var u models.User
	err := row.Scan(&u.ID, &u.Name, &u.Role, &u.PasswordHash, &u.Address,
		&u.PhotoUpdatedAt, &u.Budget, &u.ProfileComplete, &u.HasPhoto)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &u, nil
}

func (s *Store) UserByName(ctx context.Context, name string) (*models.User, error) {
	return scanUser(s.DB.QueryRow(ctx,
		`SELECT `+userCols+` FROM users WHERE lower(name) = lower($1)`, name))
}

func (s *Store) UserByID(ctx context.Context, id int) (*models.User, error) {
	return scanUser(s.DB.QueryRow(ctx, `SELECT `+userCols+` FROM users WHERE id = $1`, id))
}

func (s *Store) CreateUser(ctx context.Context, name, role, hash string) (bool, error) {
	tag, err := s.DB.Exec(ctx,
		`INSERT INTO users (name, role, password_hash) VALUES ($1, $2, $3) ON CONFLICT (name) DO NOTHING`,
		name, role, hash)
	if err != nil {
		return false, err
	}
	return tag.RowsAffected() == 1, nil
}

func (s *Store) SetAddress(ctx context.Context, id int, address string) error {
	_, err := s.DB.Exec(ctx, `UPDATE users SET address = $2 WHERE id = $1`, id, address)
	return err
}

func (s *Store) SetPhoto(ctx context.Context, id int, data []byte, contentType string) error {
	_, err := s.DB.Exec(ctx,
		`UPDATE users SET photo = $2, photo_type = $3, photo_updated_at = now() WHERE id = $1`,
		id, data, contentType)
	return err
}

func (s *Store) Photo(ctx context.Context, id int) ([]byte, string, error) {
	var data []byte
	var ct string
	err := s.DB.QueryRow(ctx,
		`SELECT photo, photo_type FROM users WHERE id = $1 AND photo IS NOT NULL`, id).Scan(&data, &ct)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, "", nil
	}
	return data, ct, err
}

func (s *Store) RefreshComplete(ctx context.Context, id int) (bool, error) {
	var ok bool
	err := s.DB.QueryRow(ctx, `
		UPDATE users u SET profile_complete = (
			u.photo IS NOT NULL
			AND length(trim(u.address)) > 0
			AND (SELECT count(*) FROM answers a WHERE a.user_id = u.id AND length(trim(a.answer)) > 0)
			  = (SELECT count(*) FROM questions)
		) WHERE u.id = $1 RETURNING u.profile_complete`, id).Scan(&ok)
	return ok, err
}

func (s *Store) Statuses(ctx context.Context) ([]models.UserStatus, error) {
	rows, err := s.DB.Query(ctx, `
		SELECT id, name, profile_complete, photo IS NOT NULL,
		       COALESCE(EXTRACT(EPOCH FROM photo_updated_at)::bigint, 0)
		FROM users ORDER BY id`)
	if err != nil {
		return nil, err
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[models.UserStatus])
}