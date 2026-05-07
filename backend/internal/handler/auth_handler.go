package handler

import (
	"net/http"

	"hr_app/internal/usecase"

	"github.com/gin-gonic/gin"
)

type AuthHandler struct {
	usecase *usecase.AuthUsecase
}

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

func NewAuthHandler(usecase *usecase.AuthUsecase) AuthHandler {
	return AuthHandler{usecase: usecase}
}

func (handler AuthHandler) Login(ctx *gin.Context) {
	var request LoginRequest
	if err := ctx.ShouldBindJSON(&request); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid request"})
		return
	}

	token, err := handler.usecase.Login(request.Email, request.Password)
	if err != nil {
		switch err {
		case usecase.ErrEmptyCredentials:
			ctx.JSON(http.StatusBadRequest, gin.H{"message": "username dan password wajib diisi"})
		case usecase.ErrEmailInvalid:
			ctx.JSON(http.StatusUnauthorized, gin.H{"message": "email salah"})
		case usecase.ErrPasswordInvalid:
			ctx.JSON(http.StatusUnauthorized, gin.H{"message": "password salah"})
		default:
			ctx.JSON(http.StatusUnauthorized, gin.H{"message": "invalid credentials"})
		}
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"access_token": token,
		"token_type":   "Bearer",
		"expires_in":   60,
	})
}
