package handler

import (
	"net/http"
	"strconv"
	"time"

	"hr_app/internal/config"
	"hr_app/internal/domain"
	"hr_app/internal/report"
	"hr_app/internal/usecase"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type KaryawanHandler struct {
	usecase *usecase.KaryawanUsecase
	cfg     config.Config
}

type KaryawanRequest struct {
	Nama     string  `json:"nama" binding:"required"`
	TglLahir string  `json:"tgl_lahir" binding:"required"`
	Gaji     float64 `json:"gaji" binding:"required"`
}

type KaryawanResponse struct {
	ID       uint    `json:"id"`
	Nama     string  `json:"nama"`
	TglLahir string  `json:"tgl_lahir"`
	Gaji     float64 `json:"gaji"`
}

func NewKaryawanHandler(usecase *usecase.KaryawanUsecase, cfg config.Config) KaryawanHandler {
	return KaryawanHandler{usecase: usecase, cfg: cfg}
}

func (handler KaryawanHandler) Create(ctx *gin.Context) {
	var request KaryawanRequest
	if err := ctx.ShouldBindJSON(&request); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid request"})
		return
	}

	tglLahir, err := time.Parse("2006-01-02", request.TglLahir)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "tgl_lahir must be YYYY-MM-DD"})
		return
	}

	karyawan := domain.Karyawan{
		Nama:     request.Nama,
		TglLahir: tglLahir,
		Gaji:     request.Gaji,
	}

	if err := handler.usecase.Create(&karyawan); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to create karyawan"})
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{"message": "data sudah berhasil ditambah"})
}

func (handler KaryawanHandler) GetByID(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	karyawan, err := handler.usecase.GetByID(id)
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"message": "karyawan not found"})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch karyawan"})
		return
	}

	ctx.JSON(http.StatusOK, toResponse(*karyawan))
}

func (handler KaryawanHandler) List(ctx *gin.Context) {
	page, limit, _, err := parsePagination(ctx)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid pagination"})
		return
	}

	karyawan, total, err := handler.usecase.ListPaginated(page, limit)
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch karyawan"})
		return
	}

	responses := make([]KaryawanResponse, 0, len(karyawan))
	for _, item := range karyawan {
		responses = append(responses, toResponse(item))
	}

	ctx.JSON(http.StatusOK, PaginatedResponse{
		Data:       responses,
		Page:       page,
		Limit:      limit,
		Total:      total,
		TotalPages: totalPages(total, limit),
	})
}

func (handler KaryawanHandler) Update(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	var request KaryawanRequest
	if err := ctx.ShouldBindJSON(&request); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid request"})
		return
	}

	tglLahir, err := time.Parse("2006-01-02", request.TglLahir)
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "tgl_lahir must be YYYY-MM-DD"})
		return
	}

	karyawan, err := handler.usecase.GetByID(id)
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			ctx.JSON(http.StatusNotFound, gin.H{"message": "karyawan not found"})
			return
		}

		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch karyawan"})
		return
	}

	karyawan.Nama = request.Nama
	karyawan.TglLahir = tglLahir
	karyawan.Gaji = request.Gaji

	if err := handler.usecase.Update(karyawan); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to update karyawan"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "data sudah berhasil diubah"})
}

func (handler KaryawanHandler) Delete(ctx *gin.Context) {
	id, err := parseID(ctx.Param("id"))
	if err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"message": "invalid id"})
		return
	}

	if err := handler.usecase.Delete(id); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to delete karyawan"})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{"message": "data sudah berhasil dihapus"})
}

func (handler KaryawanHandler) ReportPDF(ctx *gin.Context) {
	karyawan, err := handler.usecase.List()
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to fetch karyawan"})
		return
	}

	payload, err := report.GenerateKaryawanPDF(karyawan, report.Options{
		Title:    handler.cfg.ReportTitle,
		Company:  handler.cfg.ReportCompany,
		LogoPath: handler.cfg.ReportLogoPath,
	})
	if err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{"message": "failed to generate report"})
		return
	}

	ctx.Header("Content-Type", "application/pdf")
	ctx.Header("Content-Disposition", "inline; filename=karyawan-report.pdf")
	ctx.Writer.WriteHeader(http.StatusOK)
	_, _ = ctx.Writer.Write(payload)
}

func parseID(raw string) (uint, error) {
	id, err := strconv.ParseUint(raw, 10, 32)
	if err != nil {
		return 0, err
	}

	return uint(id), nil
}

func toResponse(karyawan domain.Karyawan) KaryawanResponse {
	return KaryawanResponse{
		ID:       karyawan.ID,
		Nama:     karyawan.Nama,
		TglLahir: karyawan.TglLahir.Format("2006-01-02"),
		Gaji:     karyawan.Gaji,
	}
}
