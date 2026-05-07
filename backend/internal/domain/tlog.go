package domain

import "time"

type Tlog struct {
	ID         uint      `json:"id" gorm:"primaryKey"`
	Tanggal    time.Time `json:"tanggal"`
	Jam        string    `json:"jam"`
	Keterangan string    `json:"keterangan"`
}

func (Tlog) TableName() string {
	return "tlog"
}
