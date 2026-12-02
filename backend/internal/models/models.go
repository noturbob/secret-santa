package models

import "time"

type User struct {
	ID              int
	Name            string
	Role            string
	PasswordHash    string
	Address         string
	PhotoUpdatedAt  *time.Time
	Budget          int
	ProfileComplete bool
	HasPhoto        bool
}

func (u *User) PhotoV() int64 {
	if u.PhotoUpdatedAt == nil {
		return 0
	}
	return u.PhotoUpdatedAt.Unix()
}

type Question struct {
	ID       int    `json:"id"`
	Position int    `json:"position"`
	Prompt   string `json:"prompt"`
}

type Answer struct {
	QuestionID int    `json:"question_id"`
	Answer     string `json:"answer"`
}

type QA struct {
	Prompt string `json:"prompt"`
	Answer string `json:"answer"`
}

type UserStatus struct {
	ID       int    `json:"id"`
	Name     string `json:"name"`
	Complete bool   `json:"complete"`
	HasPhoto bool   `json:"has_photo"`
	PhotoV   int64  `json:"photo_v"`
}