package http

import (
	"hr_app/internal/config"
	"hr_app/internal/handler"
	"hr_app/internal/middleware"

	"github.com/gin-gonic/gin"
)

func NewRouter(cfg config.Config, authHandler handler.AuthHandler, karyawanHandler handler.KaryawanHandler, tlogHandler handler.TlogHandler) *gin.Engine {
	router := gin.Default()
	router.Use(middleware.CORS(cfg.FrontendOrigin))

	router.POST("/api/login", authHandler.Login)

	auth := router.Group("/api")
	auth.Use(middleware.JWTAuth(cfg))
	{
		auth.GET("/karyawan", karyawanHandler.List)
		auth.POST("/karyawan", karyawanHandler.Create)
		auth.GET("/karyawan/:id", karyawanHandler.GetByID)
		auth.PUT("/karyawan/:id", karyawanHandler.Update)
		auth.DELETE("/karyawan/:id", karyawanHandler.Delete)
		auth.GET("/karyawan/report/pdf", karyawanHandler.ReportPDF)

		auth.GET("/tlog", tlogHandler.List)
		auth.POST("/tlog", tlogHandler.Create)
		auth.GET("/tlog/:id", tlogHandler.GetByID)
		auth.PUT("/tlog/:id", tlogHandler.Update)
		auth.DELETE("/tlog/:id", tlogHandler.Delete)
	}

	return router
}
