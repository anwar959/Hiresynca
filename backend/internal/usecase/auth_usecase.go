package usecase

import (
	"errors"
	"time"

	"hr_app/internal/config"

	"github.com/golang-jwt/jwt/v5"
)

const (
	dummyEmail    = "admin@gmail.com"
	dummyPassword = "pass123"
)

var (
	ErrEmptyCredentials = errors.New("empty credentials")
	ErrEmailInvalid     = errors.New("email invalid")
	ErrPasswordInvalid  = errors.New("password invalid")
)

type AuthUsecase struct {
	cfg config.Config
}

func NewAuthUsecase(cfg config.Config) *AuthUsecase {
	return &AuthUsecase{cfg: cfg}
}

func (uc *AuthUsecase) Login(email, password string) (string, error) {
	if email == "" || password == "" {
		return "", ErrEmptyCredentials
	}

	if email != dummyEmail {
		return "", ErrEmailInvalid
	}

	if password != dummyPassword {
		return "", ErrPasswordInvalid
	}

	expiresAt := time.Now().Add(time.Duration(uc.cfg.JWTExpiryMinutes) * time.Minute)
	claims := jwt.MapClaims{
		"sub": email,
		"exp": expiresAt.Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString([]byte(uc.cfg.JWTSecret))
}
