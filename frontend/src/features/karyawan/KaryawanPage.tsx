import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import {
  createKaryawan,
  deleteKaryawan,
  getKaryawan,
  updateKaryawan,
} from '../../api/karyawanApi'
import { downloadKaryawanReport } from '../../api/reportApi'
import type { Karyawan } from '../../types/karyawan'
import Modal from '../../components/Modal'
import KaryawanForm from './components/KaryawanForm'
import KaryawanTable from './components/KaryawanTable'
import { Plus, Download } from 'lucide-react';

const KaryawanPage = () => {
  const [data, setData] = useState<Karyawan[]>([])
  const [selected, setSelected] = useState<Karyawan | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Karyawan | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadData = async (showToast = false) => {
    setIsLoading(true)
    setError(null)
    try {
      const result = await getKaryawan()
      setData(result)
      if (showToast) {
        toast.success('Data karyawan diperbarui.')
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal memuat data.'
      setError(message)
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  const handleSubmit = async (values: Omit<Karyawan, 'id'>) => {
    try {
      if (selected) {
        await updateKaryawan(selected.id, values)
        toast.success('Data karyawan diperbarui.')
      } else {
        await createKaryawan(values)
        toast.success('Karyawan baru ditambahkan.')
      }
      setSelected(null)
      setIsFormOpen(false)
      await loadData()
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal menyimpan data.'
      setError(message)
      toast.error(message)
    }
  }

  const handleDelete = (karyawan: Karyawan) => {
    setPendingDelete(karyawan)
  }

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return
    try {
      await deleteKaryawan(pendingDelete.id)
      toast.success('Data karyawan dihapus.')
      setPendingDelete(null)
      await loadData()
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal menghapus data.'
      setError(message)
      toast.error(message)
    }
  }

  const handleReport = async () => {
    try {
      const blob = await downloadKaryawanReport()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'laporan-karyawan.pdf'
      link.click()
      window.URL.revokeObjectURL(url)
      toast.success('Laporan karyawan berhasil diunduh.')
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Gagal mengunduh laporan.'
      setError(message)
      toast.error(message)
    }
  }

  const handleOpenCreate = () => {
    setSelected(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (karyawan: Karyawan) => {
    setSelected(karyawan)
    setIsFormOpen(true)
  }

  return (
    <main className="px-9 pb-12 pt-8">
      <section className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-stone-900">
            Manajemen Karyawan
          </h1>
          <p className="mt-2 max-w-xl text-sm text-stone-500">
            Kelola data karyawan, lakukan perubahan cepat, dan unduh laporan PDF
            langsung dari sistem HR.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            className="rounded-lg flex flex-row items-center bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-stone-900/30 transition hover:bg-stone-800 active:scale-[0.98] cursor-pointer"
            type="button"
            onClick={handleOpenCreate}
          >
            <Plus className="h-4 w-4 mr-1" />
            Tambah Karyawan
          </button>
          <button
            className="rounded-lg flex flex-row items-center bg-[#0F52BA] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#0F52BA]/30 transition hover:bg-[#0F52BA]/80 active:scale-[0.98] cursor-pointer"
            type="button"
            onClick={handleReport}
          >
            <Download className="h-4 w-4 mr-1" />
            Unduh PDF
          </button>
        </div>
      </section>

      {error && (
        <div className="mb-4 rounded-xl bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="grid grid-cols-1 gap-6">
        <KaryawanTable
          data={data}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      </section>

      <Modal
        isOpen={isFormOpen}
        title={selected ? 'Ubah Data Karyawan' : 'Tambah Karyawan'}
        onClose={() => {
          setSelected(null)
          setIsFormOpen(false)
        }}
      >
        <KaryawanForm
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
            Hapus data karyawan{' '}
            <span className="font-semibold text-stone-900">
              {pendingDelete?.nama}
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

export default KaryawanPage
