package repository

import "hr_app/internal/domain"

type TlogRepository interface {
	Create(tlog *domain.Tlog) error
	GetByID(id uint) (*domain.Tlog, error)
	List() ([]domain.Tlog, error)
	ListPaginated(offset, limit int) ([]domain.Tlog, error)
	Count() (int64, error)
	Update(tlog *domain.Tlog) error
	Delete(id uint) error
}
