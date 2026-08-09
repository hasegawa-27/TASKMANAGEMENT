interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  isLoading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel = '削除',
  cancelLabel = 'キャンセル',
  isLoading,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="flex w-[360px] max-w-full flex-col gap-3 rounded-lg bg-white p-4 shadow-[0_1px_0_rgba(9,30,66,0.25)]"
      >
        <h2 className="text-sm font-semibold text-[#172b4d]">{title}</h2>
        <p className="text-xs text-[#5e6c84]">{message}</p>
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="rounded-md px-3 py-1.5 text-sm text-[#5e6c84] hover:text-[#172b4d] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-md bg-[#b04632] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#943126] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? '削除中...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
