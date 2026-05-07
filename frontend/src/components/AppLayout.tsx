import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  ClipboardList,
  IdCardLanyard,
  LayoutDashboard,
  Menu,
  SquareArrowRightExit,
  X,
  SquareUser,
} from 'lucide-react'
import useAuth from '../features/auth/useAuth'
import { AUTH_EVENT } from '../api/httpClient'

const AppLayout = () => {
  const { logout } = useAuth()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isTokenExpired, setIsTokenExpired] = useState(false)

  useEffect(() => {
    const handleUnauthorized = () => {
      setIsTokenExpired(true)
    }

    window.addEventListener(AUTH_EVENT, handleUnauthorized)
    return () => {
      window.removeEventListener(AUTH_EVENT, handleUnauthorized)
    }
  }, [])

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev)
  }

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <div className="min-h-screen  text-stone-900">
      <div className="flex min-h-screen">
        {isSidebarOpen && (
          <button
            className="fixed inset-0 z-30 bg-stone-900/30 backdrop-blur-sm md:hidden"
            onClick={handleCloseSidebar}
            type="button"
            aria-label="Tutup sidebar"
          />
        )}
        <aside
          className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col justify-between border-r border-stone-900/10 bg-white/95 px-6 py-6 shadow-[0_35px_60px_rgba(15,82,186,0.15)] transition-transform duration-300 md:static md:h-auto md:w-64 md:translate-x-0 md:bg-white/70 md:py-8 md:shadow-none md:backdrop-blur ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="space-y-8">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
                  HR Console
                </span>
                <span className="text-2xl font-bold tracking-tight text-stone-900">
                  Hiresynca
                </span>
              </div>
              <button
                className="inline-flex items-center justify-center rounded-full border border-stone-900/20 bg-white/80 p-2 text-stone-700 transition hover:bg-stone-900/5 md:hidden"
                type="button"
                onClick={handleCloseSidebar}
                aria-label="Tutup sidebar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-400">
                Menu
              </span>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#0F52BA] text-white shadow-lg shadow-[#0F52BA]/30'
                      : 'text-stone-700 hover:bg-stone-900/5'
                  }`
                }
                onClick={handleCloseSidebar}
              >
                <LayoutDashboard className="h-5 w-5" />
                Dashboard
              </NavLink>
              <NavLink
                to="/employees"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#0F52BA] text-white shadow-lg shadow-[#0F52BA]/30'
                      : 'text-stone-700 hover:bg-stone-900/5'
                  }`
                }
                onClick={handleCloseSidebar}
              >
                <IdCardLanyard className="h-5 w-5" />
                Employees
              </NavLink>
              <NavLink
                to="/reports"
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#0F52BA] text-white shadow-lg shadow-[#0F52BA]/30'
                      : 'text-stone-700 hover:bg-stone-900/5'
                  }`
                }
                onClick={handleCloseSidebar}
              >
                <ClipboardList className="h-5 w-5" />
                Reports
              </NavLink>
            </nav>
          </div>
          <div className="space-y-3">
            <button
              className="flex w-full items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-stone-800 transition hover:bg-stone-900/5"
              onClick={logout}
              type="button"
            >
              Sign Out
              <SquareArrowRightExit className="ml-2 h-5 w-5" />
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {isTokenExpired && (
            <div className="border-b border-[#0F52BA]/20 bg-[#0F52BA]/10 px-4 py-3 text-sm text-[#0F52BA] sm:px-6 md:px-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>
                  Access token sudah habis. Silakan masuk ulang.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    className="rounded-full bg-[#0F52BA] px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-[#0F52BA]/30 transition hover:bg-[#0F52BA]/85"
                    type="button"
                    onClick={logout}
                  >
                    Masuk ulang
                  </button>
                  <button
                    className="rounded-full border border-[#0F52BA]/40 px-3 py-1.5 text-xs font-semibold text-[#0F52BA] transition hover:bg-[#0F52BA]/10"
                    type="button"
                    onClick={() => setIsTokenExpired(false)}
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          )}
          <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-stone-900/10 bg-white/75 px-4 pb-4 pt-5 backdrop-blur sm:px-6 md:px-9">
            <div className="flex items-center gap-3">
              <button
                className="inline-flex items-center justify-center rounded-full border border-stone-900/20 bg-white/80 p-2 text-stone-700 transition hover:bg-stone-900/5 md:hidden"
                type="button"
                onClick={handleToggleSidebar}
                aria-label="Buka sidebar"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="flex flex-col gap-1 md:hidden">
                <span className="text-[11px] uppercase tracking-[0.35em] text-stone-500">
                  HR Console
                </span>
                <span className="text-2xl font-bold tracking-tight text-stone-900">
                  Hiresynca
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-stone-900">
              <SquareUser className="h-10 w-10 text-stone-500" />
              <div className="hidden md:flex md:flex-col">
                <span className="text-sm font-medium text-stone-900">Admin User</span>
                <span className="text-xs text-stone-500">HR Manager</span>
              </div>
            </div>
          </header>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AppLayout
