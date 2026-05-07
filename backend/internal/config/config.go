package config

import (
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

type Config struct {
	DBHost           string
	DBPort           string
	DBUser           string
	DBPassword       string
	DBName           string
	JWTSecret        string
	JWTExpiryMinutes int
	ServerPort       string
	FrontendOrigin   string
	ReportTitle      string
	ReportCompany    string
	ReportLogoPath   string
}

func Load() Config {
	_ = godotenv.Load()

	return Config{
		DBHost:           getEnv("DB_HOST", "localhost"),
		DBPort:           getEnv("DB_PORT", "5432"),
		DBUser:           getEnv("DB_USER", "postgres"),
		DBPassword:       getEnv("DB_PASSWORD", ""),
		DBName:           getEnv("DB_NAME", "hr_app"),
		JWTSecret:        getEnv("JWT_SECRET", "change-me"),
		JWTExpiryMinutes: getEnvInt("JWT_EXPIRY_MINUTES", 1),
		ServerPort:       getEnv("SERVER_PORT", "8080"),
		FrontendOrigin:   getEnv("FRONTEND_ORIGIN", ""),
		ReportTitle:      getEnv("REPORT_TITLE", "Laporan Data Karyawan"),
		ReportCompany:    getEnv("REPORT_COMPANY", "HR Department"),
		ReportLogoPath:   getEnv("REPORT_LOGO_PATH", ""),
	}
}

func getEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}

	return fallback
}

func getEnvInt(key string, fallback int) int {
	if value := os.Getenv(key); value != "" {
		if parsed, err := strconv.Atoi(value); err == nil {
			return parsed
		}
	}

	return fallback
}
