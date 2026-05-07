package repository

import "hr_app/internal/domain"

type KaryawanRepository interface {
	Create(karyawan *domain.Karyawan) error
	GetByID(id uint) (*domain.Karyawan, error)
	List() ([]domain.Karyawan, error)
	ListPaginated(offset, limit int) ([]domain.Karyawan, error)
	Count() (int64, error)
	Update(karyawan *domain.Karyawan) error
	Delete(id uint) error
}
