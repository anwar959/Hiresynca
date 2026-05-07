CREATE TABLE IF NOT EXISTS karyawan (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(255),
    tgl_lahir DATE,
    gaji NUMERIC(15,2)
);

CREATE TABLE IF NOT EXISTS tlog (
    id SERIAL PRIMARY KEY,
    tanggal DATE,
    jam TIME,
    keterangan TEXT
);
