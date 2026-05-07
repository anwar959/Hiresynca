CREATE OR REPLACE FUNCTION log_karyawan_activity()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO tlog(tanggal, jam, keterangan)
        VALUES (
            CURRENT_DATE,
            CURRENT_TIME,
            'INSERT data karyawan ID=' || NEW.id
        );
    ELSIF TG_OP = 'UPDATE' THEN
        INSERT INTO tlog(tanggal, jam, keterangan)
        VALUES (
            CURRENT_DATE,
            CURRENT_TIME,
            'UPDATE data karyawan ID=' || NEW.id
        );
    ELSIF TG_OP = 'DELETE' THEN
        INSERT INTO tlog(tanggal, jam, keterangan)
        VALUES (
            CURRENT_DATE,
            CURRENT_TIME,
            'DELETE data karyawan ID=' || OLD.id
        );
    END IF;

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_karyawan_log ON karyawan;

CREATE TRIGGER trg_karyawan_log
AFTER INSERT OR UPDATE OR DELETE
ON karyawan
FOR EACH ROW
EXECUTE FUNCTION log_karyawan_activity();
