import { useEffect } from 'react'

export type AlertType = 'success' | 'error'

interface AlertProps {
  type: AlertType
  message: string
  onClose: () => void
}

const ALERT_STYLES: Record<AlertType, string> = {
  success: 'bg-[#e3fcef] text-[#0f7b4e]',
  error: 'bg-[#ffebe6] text-[#bf2600]',
}

export function Alert({ type, message, onClose }: AlertProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      role="alert"
      className={`fixed right-4 top-4 z-30 flex items-center gap-3 rounded-md px-4 py-2.5 text-sm font-medium shadow-[0_4px_8px_rgba(9,30,66,0.25)] ${ALERT_STYLES[type]}`}
    >
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="閉じる"
        className="text-current opacity-70 hover:opacity-100"
      >
        ✕
      </button>
    </div>
  )
}
