import { useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Karyawan } from '../../../types/karyawan'

type FormValues = Omit<Karyawan, 'id'>

type Props = {
  selected: Karyawan | null
  onSubmit: (values: FormValues) => Promise<void>
  onCancel: () => void
}

const defaultValues: FormValues = {
  nama: '',
  tgl_lahir: '',
  gaji: 0,
}

const KaryawanForm = ({ selected, onSubmit, onCancel }: Props) => {
  const [values, setValues] = useState<FormValues>(defaultValues)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (selected) {
      setValues({
        nama: selected.nama,
        tgl_lahir: selected.tgl_lahir.slice(0, 10),
        gaji: selected.gaji,
      })
    } else {
      setValues(defaultValues)
    }
  }, [selected])

  const formTitle = useMemo(
    () => (selected ? 'Ubah Data' : 'Tambah Karyawan'),
    [selected],
  )

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: field === 'gaji' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await onSubmit(values)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form
      className="rounded-2xl border border-stone-900/10 bg-white/80 p-6 shadow-[0_24px_40px_rgba(54,46,40,0.08)]"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-3.5">
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Nama</span>
          <input
            value={values.nama}
            onChange={(event) => handleChange('nama', event.target.value)}
            placeholder="Nama lengkap"
            required
            className="rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-[#0F52BA] focus:ring-2 focus:ring-[#3F73DC]"
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Tanggal Lahir</span>
          <input
            type="date"
            value={values.tgl_lahir}
            onChange={(event) => handleChange('tgl_lahir', event.target.value)}
            required
            className="rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-[#0F52BA] focus:ring-2 focus:ring-[#3F73DC]"
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Gaji</span>
          <input
            type="number"
            min={0}
            value={values.gaji}
            onChange={(event) => handleChange('gaji', event.target.value)}
            required
            className="rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-[#0F52BA] focus:ring-2 focus:ring-[#3F73DC]"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          className="rounded-full bg-[#0F52BA] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#0F52BA]/30 transition hover:bg-[#0F52BA]/80 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isSaving}
        >
          {isSaving ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button
          className="rounded-full bg-stone-900/5 px-4 py-2 text-sm font-semibold text-stone-800 transition hover:bg-stone-900/10 active:scale-[0.98]"
          type="button"
          onClick={onCancel}
        >
          Batal
        </button>
      </div>
    </form>
  )
}

export default KaryawanForm
