import { useState, type FormEvent } from 'react'

interface CardComposerProps {
  onSubmit: (title: string, description?: string) => void
}

export function CardComposer({ onSubmit }: CardComposerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const close = () => {
    setIsOpen(false)
    setTitle('')
    setDescription('')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    onSubmit(trimmedTitle, description.trim() || undefined)
    close()
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="rounded-md px-1.5 py-1.5 text-left text-sm text-[#5e6c84] hover:bg-black/5"
      >
        + カードを追加
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 rounded-md bg-white p-2 shadow-[0_1px_0_rgba(9,30,66,0.25)]"
    >
      <textarea
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="このカードのタイトルを入力"
        rows={2}
        className="w-full resize-none rounded-md border-none px-2 py-1.5 text-sm text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="説明文（任意）"
        rows={2}
        className="w-full resize-none rounded-md border border-[#dfe1e6] px-2 py-1.5 text-xs text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
      />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-md bg-[#0079bf] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#026aa7] disabled:cursor-not-allowed disabled:opacity-50"
        >
          追加
        </button>
        <button
          type="button"
          onClick={close}
          className="text-sm text-[#5e6c84] hover:text-[#172b4d]"
        >
          キャンセル
        </button>
      </div>
    </form>
  )
}
