package usecase

import "hr_app/internal/domain"

type KaryawanUsecase struct {
	repo KaryawanRepository
}

type KaryawanRepository interface {
	Create(karyawan *domain.Karyawan) error
	GetByID(id uint) (*domain.Karyawan, error)
	List() ([]domain.Karyawan, error)
	ListPaginated(offset, limit int) ([]domain.Karyawan, error)
	Count() (int64, error)
	Update(karyawan *domain.Karyawan) error
	Delete(id uint) error
}

func NewKaryawanUsecase(repo KaryawanRepository) *KaryawanUsecase {
	return &KaryawanUsecase{repo: repo}
}

func (uc *KaryawanUsecase) Create(karyawan *domain.Karyawan) error {
	return uc.repo.Create(karyawan)
}

func (uc *KaryawanUsecase) GetByID(id uint) (*domain.Karyawan, error) {
	return uc.repo.GetByID(id)
}

func (uc *KaryawanUsecase) List() ([]domain.Karyawan, error) {
	return uc.repo.List()
}

func (uc *KaryawanUsecase) ListPaginated(page, limit int) ([]domain.Karyawan, int64, error) {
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

func (uc *KaryawanUsecase) Update(karyawan *domain.Karyawan) error {
	return uc.repo.Update(karyawan)
}

func (uc *KaryawanUsecase) Delete(id uint) error {
	return uc.repo.Delete(id)
}
