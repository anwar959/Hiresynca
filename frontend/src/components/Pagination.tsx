import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  onPageSizeChange: (size: number) => void
  pageSizeOptions?: number[]
  label?: string
}

const Pagination = ({
  page,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 30, 50],
  label = 'data',
}: Props) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const startItem = total === 0 ? 0 : (safePage - 1) * pageSize + 1
  const endItem = Math.min(safePage * pageSize, total)

  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
        Menampilkan {startItem}-{endItem} dari {total} {label}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-xs font-semibold text-stone-500">
          Page
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="rounded-lg border border-stone-900/10 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <button
          className="rounded-full border border-stone-900/10 p-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-900/5 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          type="button"
          onClick={() => onPageChange(Math.max(1, safePage - 1))}
          disabled={safePage === 1}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="text-xs font-semibold text-stone-500">
          {safePage} of {totalPages}
        </span>
        <button
          className="rounded-full border border-stone-900/10 p-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-900/5 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, safePage + 1))}
          disabled={safePage === totalPages}
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export default Pagination
