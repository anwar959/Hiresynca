package repository

import (
	"hr_app/internal/domain"

	"gorm.io/gorm"
)

type KaryawanGormRepository struct {
	db *gorm.DB
}

func NewKaryawanGormRepository(db *gorm.DB) *KaryawanGormRepository {
	return &KaryawanGormRepository{db: db}
}

func (repo *KaryawanGormRepository) Create(karyawan *domain.Karyawan) error {
	return repo.db.Create(karyawan).Error
}

func (repo *KaryawanGormRepository) GetByID(id uint) (*domain.Karyawan, error) {
	var karyawan domain.Karyawan
	if err := repo.db.First(&karyawan, id).Error; err != nil {
		return nil, err
	}

	return &karyawan, nil
}

func (repo *KaryawanGormRepository) List() ([]domain.Karyawan, error) {
	var karyawan []domain.Karyawan
	if err := repo.db.Order("id").Find(&karyawan).Error; err != nil {
		return nil, err
	}

	return karyawan, nil
}

func (repo *KaryawanGormRepository) ListPaginated(offset, limit int) ([]domain.Karyawan, error) {
	var karyawan []domain.Karyawan
	if err := repo.db.Order("id").Offset(offset).Limit(limit).Find(&karyawan).Error; err != nil {
		return nil, err
	}

	return karyawan, nil
}

func (repo *KaryawanGormRepository) Count() (int64, error) {
	var total int64
	if err := repo.db.Model(&domain.Karyawan{}).Count(&total).Error; err != nil {
		return 0, err
	}

	return total, nil
}

func (repo *KaryawanGormRepository) Update(karyawan *domain.Karyawan) error {
	return repo.db.Save(karyawan).Error
}

func (repo *KaryawanGormRepository) Delete(id uint) error {
	return repo.db.Delete(&domain.Karyawan{}, id).Error
}
