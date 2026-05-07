package handler

import (
	"errors"
	"net/http"
	"time"

	"hr_app/internal/domain"
	"hr_app/internal/usecase"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type TlogHandler struct {
	usecase *usecase.TlogUsecase
}

type TlogRequest struct {
	Tanggal    string `json:"tanggal" binding:"required"`
	Jam        string `json:"jam" binding:"required"`
	Keterangan string `json:"keterangan" binding:"required"`
}

type TlogResponse struct {
	ID         uint   `json:"id"`
	Tanggal    string `json:"tanggal"`
	Jam        string `json:"jam"`
	Keterangan string `json:"keterangan"`
}

func NewTlogHandler(usecase *usecase.TlogUsecase) TlogHandler {
	return TlogHandler{usecase: usecase}
}

func (handler TlogHandler) Create(ctx *gin.Context) {
	var request TlogRequest
	if err := ctx.ShouldBindJSON(&request); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid request"})
		return
	}

	tanggal, jam, err := parseTlogDateTime(request.Tanggal, request.Jam)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": err.Error()})
		return
	}

	tlog := domain.Tlog{
		Tanggal:    tanggal,
		Jam:        jam,
		Keterangan: request.Keterangan,
	}

	if err := handler.usecase.Create(&tlog); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to create tlog"})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{"message": "data sudah berhasil ditambah"})
}

func (handler TlogHandler) GetByID(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	tlog, err := handler.usecase.GetByID(id)
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"message": "tlog not found"})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch tlog"})
		return
	}

	ctx.JSON(http.StatusOK, toTlogResponse(*tlog))
}

func (handler TlogHandler) List(ctx *gin.Context) {
	page, limit, _, err := parsePagination(ctx)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid pagination"})
		return
	}

	logs, total, err := handler.usecase.ListPaginated(page, limit)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch tlog"})
		return
	}

	responses := make([]TlogResponse, 0, len(logs))
	for _, item := range logs {
		responses = append(responses, toTlogResponse(item))
	}

	ctx.JSON(http.StatusOK, PaginatedResponse{
		Data:       responses,
		Page:       page,
		Limit:      limit,
		Total:      total,
		TotalPages: totalPages(total, limit),
	})
}

func (handler TlogHandler) Update(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	var request TlogRequest
	if err := ctx.ShouldBindJSON(&request); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid request"})
		return
	}

	tanggal, jam, err := parseTlogDateTime(request.Tanggal, request.Jam)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": err.Error()})
		return
	}

	tlog, err := handler.usecase.GetByID(id)
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"message": "tlog not found"})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch tlog"})
		return
	}

	tlog.Tanggal = tanggal
	tlog.Jam = jam
	tlog.Keterangan = request.Keterangan

	if err := handler.usecase.Update(tlog); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to update tlog"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "data sudah berhasil diubah"})
}

func (handler TlogHandler) Delete(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	if err := handler.usecase.Delete(id); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to delete tlog"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "data sudah berhasil dihapus"})
}

func parseTlogDateTime(dateRaw, timeRaw string) (time.Time, string, error) {
	tanggal, err := time.Parse("2006-01-02", dateRaw)
	if err != nil {
		return time.Time{}, "", errors.New("tanggal must be YYYY-MM-DD")
	}

	if _, err := time.Parse("15:04:05", timeRaw); err != nil {
		return time.Time{}, "", errors.New("jam must be HH:MM:SS")
	}

	return tanggal, timeRaw, nil
}

func toTlogResponse(tlog domain.Tlog) TlogResponse {
	return TlogResponse{
		ID:         tlog.ID,
		Tanggal:    tlog.Tanggal.Format("2006-01-02"),
		Jam:        tlog.Jam,
		Keterangan: tlog.Keterangan,
	}
}
