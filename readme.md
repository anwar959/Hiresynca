# NexHR

Sistem Manajemen Karyawan Modern berbasis React, Golang, PostgreSQL, JWT Authentication, dan Export PDF.

---

# Fitur Utama

- Login Authentication menggunakan JWT
- CRUD Data Karyawan
- Monitoring Aktivitas Data
- Export Laporan Karyawan ke PDF
- RESTful API
- Dashboard Responsive
- Pagination

---

# Teknologi yang Digunakan

## Frontend
- React
- Axios
- React Router DOM
- Tailwind CSS

## Backend
- Golang
- Gin Framework
- GORM
- JWT Authentication

## Database
- PostgreSQL

---

# Struktur Project

```bash
nexhr/
│
├── backend/
├── frontend/
│
└── README.md
```

---

# Setup Database

## 1. Membuat Database

```sql
CREATE DATABASE hr_app;
```

---

## 2. Create database File SQL

```bash
CREATE DATABASE hr_app;
```

---

# Struktur Table

## Table: karyawan

CREATE TABLE karyawan (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(255),
    tgl_lahir DATE,
    gaji NUMERIC(15,2)
);

---

## Table: tlog

CREATE TABLE tlog (
    id SERIAL PRIMARY KEY,
    tanggal DATE,
    jam TIME,
    keterangan TEXT
);

---

# Install Backend

## 1. Masuk ke folder backend

```bash
cd backend
```

---

## 2. Install Dependency

```bash
go mod tidy
```

---

## 3. Konfigurasi Environment

Buat file `.env`

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=passwordanda
DB_NAME=hr_app

JWT_SECRET=mysecretkey
```

---

# Menjalankan Backend

```bash
go run main.go
```

Backend berjalan pada:

```txt
http://localhost:8080
```

---

# Install Frontend

## 1. Masuk ke folder frontend

```bash
cd frontend
```

---

## 2. Install Dependency

```bash
npm install
```

---

# Menjalankan Frontend

```bash
npm run dev
```

Frontend berjalan pada:

```txt
http://localhost:5173
```

---

# Login Dummy

```txt
Email    : admin@gmail.com
Password : pass123
```

Token JWT akan expired dalam:
- 1 menit

---

# Endpoint API

---

# Authentication

## Login

```http
POST /login
```

### Request Body

```json
{
  "email": "admin@gmail.com",
  "password": "pass123"
}
```

---

# API Karyawan

Semua endpoint di bawah membutuhkan JWT Bearer Token.

---

## Mendapatkan Semua Data Karyawan

```http
GET /karyawan
```

---

## Mendapatkan Detail Karyawan Berdasarkan ID

```http
GET /karyawan/:id
```

---

## Menambahkan Data Karyawan

```http
POST /karyawan
```

### Request Body

```json
{
  "nama": "Anwar",
  "tgl_lahir": "2000-01-01",
  "gaji": 7000000
}
```

---

## Mengubah Data Karyawan

```http
PUT /karyawan/:id
```

---

## Menghapus Data Karyawan

```http
DELETE /karyawan/:id
```

---

# API Report

## Export PDF

```http
GET /report/pdf
```

---

# Fitur Dashboard

- Login Authentication JWT
- CRUD Karyawan
- Monitoring Activity Log
- Statistik Gaji Karyawan
- Export PDF
- Responsive Admin Dashboard
- Pagination

---

# Author

Dikembangkan oleh Anwar Nabawi