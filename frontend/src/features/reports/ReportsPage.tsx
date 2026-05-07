import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import {
  createTlog,
  deleteTlog,
  getTlog,
  updateTlog,
} from '../../api/tlogApi'
import type { Tlog } from '../../types/tlog'
import Modal from '../../components/Modal'
import TlogForm from './components/TlogForm'
import TlogTable from './components/TlogTable'
import { Plus } from 'lucide-react';

const ReportsPage = () => {
  const [data, setData] = useState<Tlog[]>([])
  const [selected, setSelected] = useState<Tlog | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Tlog | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadData = async (showToast = false) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getTlog()
      setData(result)
      if (showToast) {
        toast.success('Log aktivitas diperbarui.')
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal memuat data.'
      setError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  const handleSubmit = async (values: Omit<Tlog, 'id'>) => {
    try {
      if (selected) {
        await updateTlog(selected.id, values)
        toast.success('Log aktivitas diperbarui.')
      } else {
        await createTlog(values)
        toast.success('Log aktivitas ditambahkan.')
      }
      setSelected(null)
      setIsFormOpen(false)
      await loadData()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan data.'
      setError(message)
      toast.error(message)
    }
  }

  const handleDelete = (row: Tlog) => {
    setPendingDelete(row)
  }

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteTlog(pendingDelete.id)
      toast.success('Log aktivitas dihapus.')
      setPendingDelete(null)
      await loadData()
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus data.'
      setError(message)
      toast.error(message)
    }
  }

  const handleOpenCreate = () => {
    setSelected(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (row: Tlog) => {
    setSelected(row)
    setIsFormOpen(true)
  }

  return (
    <main className="px-6 pb-12 pt-8 sm:px-9">
      <section className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">
            Log Aktivitas
          </h1>
          <p className="mt-2 max-w-xl text-sm text-stone-500">
            Catat peristiwa, jadwal, dan aktivitas penting untuk pelaporan internal.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            className="rounded-lg flex items-center gap-2 bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-stone-900/30 transition hover:bg-stone-800 active:scale-[0.98]"
            type="button"
            onClick={handleOpenCreate}
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Log
          </button>
        </div>
      </section>

      {error && (
        <div className="mb-4 rounded-xl bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="grid grid-cols-1 gap-6">
        <TlogTable data={data} onEdit={handleOpenEdit} onDelete={handleDelete} />
      </section>

      <Modal
        isOpen={isFormOpen}
        title={selected ? 'Ubah Log Aktivitas' : 'Tambah Log Aktivitas'}
        onClose={() => {
          setSelected(null)
          setIsFormOpen(false)
        }}
      >
        <TlogForm
          selected={selected}
          onSubmit={handleSubmit}
          onCancel={() => {
            setSelected(null)
            setIsFormOpen(false)
          }}
        />
      </Modal>

      <Modal
        isOpen={Boolean(pendingDelete)}
        title="Konfirmasi Hapus"
        onClose={() => setPendingDelete(null)}
      >
        <div className="space-y-4">
          <p className="text-sm text-stone-600">
            Hapus log aktivitas tanggal{' '}
            <span className="font-semibold text-stone-900">
              {pendingDelete ? pendingDelete.tanggal : ''}
            </span>
            ? Tindakan ini tidak dapat dibatalkan.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition hover:bg-red-600 active:scale-[0.98]"
              type="button"
              onClick={handleConfirmDelete}
            >
              Ya, hapus
            </button>
            <button
              className="rounded-full bg-stone-900/5 px-4 py-2 text-sm font-semibold text-stone-800 transition hover:bg-stone-900/10 active:scale-[0.98]"
              type="button"
              onClick={() => setPendingDelete(null)}
            >
              Batal
            </button>
          </div>
        </div>
      </Modal>
    </main>
  )
}

export default ReportsPage
