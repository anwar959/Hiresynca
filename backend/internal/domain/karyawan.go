package domain

import "time"

type Karyawan struct {
	ID       uint      `json:"id" gorm:"primaryKey"`
	Nama     string    `json:"nama"`
	TglLahir time.Time `json:"tgl_lahir"`
	Gaji     float64   `json:"gaji"`
}

func (Karyawan) TableName() string {
	return "karyawan"
}
