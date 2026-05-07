package main

import (
	"log"

	"hr_app/internal/config"
	"hr_app/internal/db"
	"hr_app/internal/handler"
	"hr_app/internal/repository"
	"hr_app/internal/transport/http"
	"hr_app/internal/usecase"
)

func main() {
	cfg := config.Load()

	conn, err := db.NewPostgres(cfg)
	if err != nil {
		log.Fatalf("db connection failed: %v", err)
	}

	karyawanRepo := repository.NewKaryawanGormRepository(conn)
	karyawanUsecase := usecase.NewKaryawanUsecase(karyawanRepo)
	karyawanHandler := handler.NewKaryawanHandler(karyawanUsecase, cfg)

	tlogRepo := repository.NewTlogGormRepository(conn)
	tlogUsecase := usecase.NewTlogUsecase(tlogRepo)
	tlogHandler := handler.NewTlogHandler(tlogUsecase)

	authUsecase := usecase.NewAuthUsecase(cfg)
	authHandler := handler.NewAuthHandler(authUsecase)

	router := http.NewRouter(cfg, authHandler, karyawanHandler, tlogHandler)

	if err := router.Run(":" + cfg.ServerPort); err != nil {
		log.Fatalf("server failed: %v", err)
	}
}
