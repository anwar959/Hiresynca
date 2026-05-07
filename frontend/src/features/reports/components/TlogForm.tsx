import { useEffect, useMemo, useState, type FormEvent } from 'react'
import type { Tlog } from '../../../types/tlog'

type FormValues = Omit<Tlog, 'id'>

type Props = {
  selected: Tlog | null
  onSubmit: (values: FormValues) => Promise<void>
  onCancel: () => void
}

const defaultValues: FormValues = {
  tanggal: '',
  jam: '',
  keterangan: '',
}

const normalizeTimeToSeconds = (value: string) => {
  if (!value) {
    return value
  }

  const parts = value.split(':')
  if (parts.length === 2) {
    return `${value}:00`
  }

  return value
}

const TlogForm = ({ selected, onSubmit, onCancel }: Props) => {
  const [values, setValues] = useState<FormValues>(defaultValues)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (selected) {
      setValues({
        tanggal: selected.tanggal.slice(0, 10),
        jam: selected.jam.slice(0, 8),
        keterangan: selected.keterangan,
      })
    } else {
      setValues(defaultValues)
    }
  }, [selected])

  const formTitle = useMemo(
    () => (selected ? 'Ubah Log Aktivitas' : 'Tambah Log Aktivitas'),
    [selected],
  )

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await onSubmit({
        ...values,
        jam: normalizeTimeToSeconds(values.jam),
      })
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form
      className="rounded-2xl border border-stone-900/10 bg-white/85 p-6 shadow-[0_24px_40px_rgba(15,23,42,0.08)]"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-3.5">
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Tanggal</span>
          <input
            type="date"
            value={values.tanggal}
            onChange={(event) => handleChange('tanggal', event.target.value)}
            required
            className="rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Jam</span>
          <input
            type="time"
            value={values.jam}
            onChange={(event) => handleChange('jam', event.target.value)}
            required
            step={1}
            className="rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </label>
        <label className="grid gap-2 text-sm text-stone-600">
          <span>Keterangan</span>
          <textarea
            rows={4}
            value={values.keterangan}
            onChange={(event) => handleChange('keterangan', event.target.value)}
            required
            className="resize-none rounded-xl border border-stone-900/10 bg-white/80 px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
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

export default TlogForm
