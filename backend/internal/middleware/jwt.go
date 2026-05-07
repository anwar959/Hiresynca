package middleware

import (
	"errors"
	"net/http"
	"strings"

	"hr_app/internal/config"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func JWTAuth(cfg config.Config) gin.HandlerFunc {
	return func(ctx *gin.Context) {
		authorization := ctx.GetHeader("Authorization")
		if authorization == "" || !strings.HasPrefix(authorization, "Bearer ") {
			ctx.JSON(http.StatusUnauthorized, gin.H{"message": "missing token"})
			ctx.Abort()
			return
		}

		tokenString := strings.TrimPrefix(authorization, "Bearer ")
		_, err := jwt.Parse(tokenString, func(token *jwt.Token) (interface{}, error) {
			return []byte(cfg.JWTSecret), nil
		})
		if err != nil {
			if errors.Is(err, jwt.ErrTokenExpired) {
				ctx.JSON(http.StatusUnauthorized, gin.H{"message": "access token sudah habis"})
				ctx.Abort()
				return
			}

			ctx.JSON(http.StatusUnauthorized, gin.H{"message": "invalid token"})
			ctx.Abort()
			return
		}

		ctx.Next()
	}
}
