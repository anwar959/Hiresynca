import { useEffect, useMemo, useState } from 'react'
import Pagination from '../../../components/Pagination'
import type { Tlog } from '../../../types/tlog'
import { formatDate } from '../../../utils/format'
import { Pencil, Trash2 } from 'lucide-react'

type Props = {
  data: Tlog[] | null
  onEdit: (row: Tlog) => void
  onDelete: (row: Tlog) => void
}

const TlogTable = ({ data, onEdit, onDelete }: Props) => {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)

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
    <div className="rounded-2xl border border-stone-900/10 bg-white/85 p-6 shadow-[0_24px_40px_rgba(15,23,42,0.08)]">
      <h3 className="mb-4 text-lg font-semibold text-stone-900">
        Daftar Log Aktivitas
      </h3>
      <div className="overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                ID
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Tanggal
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Jam
              </th>
              <th className="border-b text-center border-stone-900/10 px-2 py-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                Keterangan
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
                  <span className="inline-flex items-center rounded-full text-xs font-bold">
                    {item.id}
                  </span>
                </td>
                <td className="border-b text-center border-stone-900/10 px-2 py-3 text-stone-800">
                  {formatDate(item.tanggal)}
                </td>
                <td className="border-b text-center border-stone-900/10 px-2 py-3 text-stone-800">
                  {item.jam}
                </td>
                <td className="border-b text-center border-stone-900/10 px-2 py-3 text-stone-800">
                  {item.keterangan}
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
        label="log"
      />
    </div>
  )
}

export default TlogTable
