import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react'

type Props = {
  isOpen: boolean
  title: string
  onClose: () => void
  children: ReactNode
}

const Modal = ({ isOpen, title, onClose, children }: Props) => {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-10">
      <button
        aria-label="Tutup modal"
        className="absolute inset-0 cursor-default bg-stone-900/40 backdrop-blur-sm"
        type="button"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl rounded-3xl border border-stone-900/10 bg-white p-6 shadow-[0_30px_60px_rgba(15,23,42,0.18)]">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold text-stone-900">{title}</h2>
          <button
            className="rounded-full border border-stone-900/20 p-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-900/5 cursor-pointer"
            type="button"
            onClick={onClose}
          >
            <X className="h-3.5 w-3.5 font-semibold text-red-500" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
