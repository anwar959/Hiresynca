import { useEffect, useMemo, useState } from 'react'
import Pagination from '../../../components/Pagination'
import type { Karyawan } from '../../../types/karyawan'
import { formatCurrency, formatDate } from '../../../utils/format'
import { Pencil, Trash2 } from 'lucide-react'

type Props = {
  data: Karyawan[] | null
  onEdit: (karyawan: Karyawan) => void
  onDelete: (karyawan: Karyawan) => void
}

const KaryawanTable = ({ data, onEdit, onDelete }: Props) => {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const getInitials = (name: string) =>
    name
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  const safeData = data ?? []
  const totalPages = Math.max(1, Math.ceil(safeData.length / pageSize))

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages)
    }
  }, [page, totalPages])

  const pagedData = useMemo(() => {
    const start = (page - 1) * pageSize
    return safeData.slice(start, start + pageSize)
  }, [safeData, page, pageSize])

  return (
    <div className="rounded-2xl border border-stone-900/10 bg-white/80 p-6 shadow-[0_24px_40px_rgba(54,46,40,0.08)]">
      <h3 className="mb-4 text-lg font-semibold text-stone-900">
        Daftar Karyawan
      </h3>
      <div className="overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                ID
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Nama
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Tgl Lahir
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Gaji
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {pagedData.map((item) => (
              <tr key={item.id}>
                <td className="border-b text-center border-stone-900/10 px-2 py-3">
                  <span className="inline-flex items-center text-xs font-bold text-stone-900">
                    {item.id}
                  </span>
                </td>
                <td className="border-b border-stone-900/10 px-2 py-3 text-center font-medium text-stone-800">
                  <div className="flex items-center justify-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0F52BA] text-xs font-semibold text-white">
                      {getInitials(item.nama)}
                    </span>
                    <span>{item.nama}</span>
                  </div>
                </td>
                <td className="border-b text-center border-stone-900/10 px-2 py-3 text-stone-800">
                  {formatDate(item.tgl_lahir)}
                </td>
                <td className="border-b text-right border-stone-900/10 px-2 py-3 text-stone-800">
                  {formatCurrency(item.gaji)}
                </td>
                <td className="border-b text-center border-stone-900/10 px-2 py-3">
                  <div className="flex justify-center flex-wrap gap-2">
                    <button
                      className="text-xs font-semibold text-stone-800 transition cursor-pointer hover:text-stone-900"
                      type="button"
                      onClick={() => onEdit(item)}
                    >
                      <Pencil className="h-3.5 w-3.5 text-[#0F52BA]" />
                    </button>
                    <button
                      className="text-xs font-semibold text-stone-800 transition cursor-pointer hover:text-stone-900"
                      type="button"
                      onClick={() => onDelete(item)}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-[#EF4444]" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {safeData.length === 0 && (
          <p className="mt-3 text-sm text-stone-500">
            Tidak ada data untuk saat ini.
          </p>
        )}
      </div>
      <Pagination
        page={page}
        pageSize={pageSize}
        total={safeData.length}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size)
          setPage(1)
        }}
        label="karyawan"
      />
    </div>
  )
}

export default KaryawanTable
