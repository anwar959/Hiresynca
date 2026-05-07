package report

import (
	"bytes"
	"fmt"
	"time"

	"hr_app/internal/domain"

	"github.com/jung-kurt/gofpdf"
)

type Options struct {
	Title    string
	Company  string
	LogoPath string
}

func GenerateKaryawanPDF(data []domain.Karyawan, options Options) ([]byte, error) {
	pdf := gofpdf.New("P", "mm", "A4", "")
	pdf.SetMargins(15, 15, 15)
	pdf.AddPage()

	if options.LogoPath != "" {
		pdf.ImageOptions(options.LogoPath, 15, 12, 20, 0, false, gofpdf.ImageOptions{}, 0, "")
	}

	pdf.SetFont("Arial", "B", 14)
	pdf.Cell(0, 8, options.Company)
	pdf.Ln(6)

	pdf.SetFont("Arial", "", 12)
	pdf.Cell(0, 8, options.Title)
	pdf.Ln(6)

	pdf.SetFont("Arial", "", 10)
	pdf.Cell(0, 6, "Tanggal: "+time.Now().Format("02-01-2006"))
	pdf.Ln(10)

	pdf.SetFont("Arial", "B", 10)
	pdf.SetFillColor(230, 230, 230)
	headers := []string{"ID", "Nama", "Tgl Lahir", "Gaji"}
	widths := []float64{10, 80, 35, 40}
	for i, header := range headers {
		pdf.CellFormat(widths[i], 7, header, "1", 0, "C", true, 0, "")
	}
	pdf.Ln(-1)

	pdf.SetFont("Arial", "", 10)
	for _, item := range data {
		row := []string{
			fmt.Sprintf("%d", item.ID),
			item.Nama,
			item.TglLahir.Format("2006-01-02"),
			fmt.Sprintf("%.2f", item.Gaji),
		}
		for i, cell := range row {
			pdf.CellFormat(widths[i], 7, cell, "1", 0, "L", false, 0, "")
		}
		pdf.Ln(-1)
	}

	var buffer bytes.Buffer
	if err := pdf.Output(&buffer); err != nil {
		return nil, err
	}

	return buffer.Bytes(), nil
}
