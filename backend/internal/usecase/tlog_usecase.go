package usecase

import "hr_app/internal/domain"

type TlogUsecase struct {
	repo TlogRepository
}

type TlogRepository interface {
	Create(tlog *domain.Tlog) error
	GetByID(id uint) (*domain.Tlog, error)
	List() ([]domain.Tlog, error)
	ListPaginated(offset, limit int) ([]domain.Tlog, error)
	Count() (int64, error)
	Update(tlog *domain.Tlog) error
	Delete(id uint) error
}

func NewTlogUsecase(repo TlogRepository) *TlogUsecase {
	return &TlogUsecase{repo: repo}
}

func (uc *TlogUsecase) Create(tlog *domain.Tlog) error {
	return uc.repo.Create(tlog)
}

func (uc *TlogUsecase) GetByID(id uint) (*domain.Tlog, error) {
	return uc.repo.GetByID(id)
}

func (uc *TlogUsecase) List() ([]domain.Tlog, error) {
	return uc.repo.List()
}

func (uc *TlogUsecase) ListPaginated(page, limit int) ([]domain.Tlog, int64, error) {
	offset := (page - 1) * limit
	total, err := uc.repo.Count()
	if err != nil {
		return nil, 0, err
	}

	items, err := uc.repo.ListPaginated(offset, limit)
	if err != nil {
		return nil, 0, err
	}

	return items, total, nil
}

func (uc *TlogUsecase) Update(tlog *domain.Tlog) error {
	return uc.repo.Update(tlog)
}

func (uc *TlogUsecase) Delete(id uint) error {
	return uc.repo.Delete(id)
}
