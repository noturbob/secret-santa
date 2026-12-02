-- +goose Up
CREATE TABLE users (
  id               SERIAL PRIMARY KEY,
  name             TEXT NOT NULL UNIQUE,
  role             TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  password_hash    TEXT NOT NULL,
  address          TEXT NOT NULL DEFAULT '',
  photo            BYTEA,
  photo_type       TEXT NOT NULL DEFAULT '',
  photo_updated_at TIMESTAMPTZ,
  budget           INT NOT NULL DEFAULT 1000,
  profile_complete BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE questions (
  id       SERIAL PRIMARY KEY,
  position INT NOT NULL,
  prompt   TEXT NOT NULL
);

CREATE TABLE answers (
  user_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id INT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  answer      TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (user_id, question_id)
);

CREATE TABLE assignments (
  giver_id     INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  receiver_enc BYTEA NOT NULL
);

CREATE TABLE settings (
  id        INT PRIMARY KEY CHECK (id = 1),
  draw_done BOOLEAN NOT NULL DEFAULT FALSE,
  draw_at   TIMESTAMPTZ
);
INSERT INTO settings (id) VALUES (1);

-- +goose Down
DROP TABLE settings;
DROP TABLE assignments;
DROP TABLE answers;
DROP TABLE questions;
DROP TABLE users;