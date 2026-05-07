package handler

import (
	"errors"
	"math"
	"strconv"

	"github.com/gin-gonic/gin"
)

const (
	defaultPage  = 1
	defaultLimit = 10
	maxLimit     = 100
)

type PaginatedResponse struct {
	Data       interface{} `json:"data"`
	Page       int         `json:"page"`
	Limit      int         `json:"limit"`
	Total      int64       `json:"total"`
	TotalPages int         `json:"total_pages"`
}

func parsePagination(ctx *gin.Context) (int, int, int, error) {
	page, err := parsePositiveInt(ctx.DefaultQuery("page", strconv.Itoa(defaultPage)))
	if err != nil {
		return 0, 0, 0, err
	}

	limit, err := parsePositiveInt(ctx.DefaultQuery("limit", strconv.Itoa(defaultLimit)))
	if err != nil {
		return 0, 0, 0, err
	}

	if limit > maxLimit {
		limit = maxLimit
	}

	offset := (page - 1) * limit
	return page, limit, offset, nil
}

func parsePositiveInt(raw string) (int, error) {
	value, err := strconv.Atoi(raw)
	if err != nil || value < 1 {
		return 0, errors.New("invalid number")
	}

	return value, nil
}

func totalPages(total int64, limit int) int {
	if total == 0 {
		return 0
	}

	return int(math.Ceil(float64(total) / float64(limit)))
}
