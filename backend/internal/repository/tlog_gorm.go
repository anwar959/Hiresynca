package repository

import (
	"hr_app/internal/domain"

	"gorm.io/gorm"
)

type TlogGormRepository struct {
	db *gorm.DB
}

func NewTlogGormRepository(db *gorm.DB) *TlogGormRepository {
	return &TlogGormRepository{db: db}
}

func (repo *TlogGormRepository) Create(tlog *domain.Tlog) error {
	return repo.db.Create(tlog).Error
}

func (repo *TlogGormRepository) GetByID(id uint) (*domain.Tlog, error) {
	var tlog domain.Tlog
	if err := repo.db.First(&tlog, id).Error; err != nil {
		return nil, err
	}

	return &tlog, nil
}

func (repo *TlogGormRepository) List() ([]domain.Tlog, error) {
	var tlog []domain.Tlog
	if err := repo.db.Order("id").Find(&tlog).Error; err != nil {
		return nil, err
	}

	return tlog, nil
}

func (repo *TlogGormRepository) ListPaginated(offset, limit int) ([]domain.Tlog, error) {
	var tlog []domain.Tlog
	if err := repo.db.Order("id").Offset(offset).Limit(limit).Find(&tlog).Error; err != nil {
		return nil, err
	}

	return tlog, nil
}

func (repo *TlogGormRepository) Count() (int64, error) {
	var total int64
	if err := repo.db.Model(&domain.Tlog{}).Count(&total).Error; err != nil {
		return 0, err
	}

	return total, nil
}

func (repo *TlogGormRepository) Update(tlog *domain.Tlog) error {
	return repo.db.Save(tlog).Error
}

func (repo *TlogGormRepository) Delete(id uint) error {
	return repo.db.Delete(&domain.Tlog{}, id).Error
}
