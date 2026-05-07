import { useEffect, useMemo, useState } from 'react'
import { Users, Wallet, TrendingUp } from 'lucide-react'
import { formatCurrency } from '../../utils/format'
import type { Karyawan } from '../../types/karyawan'
import { getKaryawan } from '../../api/karyawanApi'

const DashboardPage = () => {
  const [data, setData] = useState<Karyawan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true

    const loadData = async () => {
      try {
        const response = await getKaryawan()
        if (isMounted) {
          setData(response)
          setError(null)
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Gagal memuat data')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  const totals = useMemo(() => {
    const totalEmployees = data.length
    const totalSalary = data.reduce((sum, item) => sum + item.gaji, 0)
    const averageSalary = totalEmployees
      ? Math.round(totalSalary / totalEmployees)
      : 0

    return { totalEmployees, totalSalary, averageSalary }
  }, [data])

  return (
    <main className="px-6 pb-12 pt-8 sm:px-9">
      <section className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-400">
          Dashboard
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-stone-900">
          Ringkasan Tenaga Kerja
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-500">
          Pantau kesehatan payroll, pertumbuhan tenaga kerja, dan rata-rata
          pengeluaran gaji dengan cepat.
        </p>
        {error && (
          <p className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-stone-900/10 bg-white/85 p-6 shadow-[0_24px_50px_rgba(15,82,186,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
              Total Karyawan
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-700">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-3xl font-semibold text-stone-900">
            {isLoading ? '...' : totals.totalEmployees}
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Aktif di sistem payroll
          </p>
        </div>

        <div className="rounded-2xl border border-stone-900/10 bg-white/85 p-6 shadow-[0_24px_50px_rgba(15,82,186,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
              Total Gaji
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-3xl font-semibold text-stone-900">
            {isLoading ? '...' : formatCurrency(totals.totalSalary)}
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Akumulasi pengeluaran gaji
          </p>
        </div>

        <div className="rounded-2xl border border-stone-900/10 bg-white/85 p-6 shadow-[0_24px_50px_rgba(15,82,186,0.12)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
              Rata-rata Gaji
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-700">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 text-3xl font-semibold text-stone-900">
            {isLoading ? '...' : formatCurrency(totals.averageSalary)}
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Rerata gaji per karyawan
          </p>
        </div>
      </section>
    </main>
  )
}

export default DashboardPage
