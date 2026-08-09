import { useState, type FormEvent } from 'react'
import type { Card, Priority, UpdateCardInput } from '../types/card'

const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: 'LOW', label: '低' },
  { value: 'MEDIUM', label: '中' },
  { value: 'HIGH', label: '高' },
]

interface CardDetailModalProps {
  card: Card
  onClose: () => void
  onSave: (id: string, input: UpdateCardInput) => void
  onDelete: (card: Card) => void
}

export function CardDetailModal({ card, onClose, onSave, onDelete }: CardDetailModalProps) {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description ?? '')
  const [priority, setPriority] = useState<Priority>(card.priority)
  const [dueDate, setDueDate] = useState(card.dueDate ?? '')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    onSave(card.id, {
      title: trimmedTitle,
      description: description.trim() || undefined,
      priority,
      dueDate: dueDate || undefined,
    })
  }

  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex w-[480px] max-w-full flex-col gap-3 rounded-lg bg-white p-4 shadow-[0_1px_0_rgba(9,30,66,0.25)]"
      >
        <textarea
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タイトル"
          rows={2}
          className="w-full resize-none rounded-md border-none px-2 py-1.5 text-sm font-medium text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="説明文（任意）"
          rows={4}
          className="w-full resize-none rounded-md border border-[#dfe1e6] px-2 py-1.5 text-xs text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
        />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-[#5e6c84]">
            優先度
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="rounded-md border border-[#dfe1e6] px-2 py-1 text-xs text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
            >
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-xs text-[#5e6c84]">
            期日
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-md border border-[#dfe1e6] px-2 py-1 text-xs text-[#172b4d] outline-none focus:ring-2 focus:ring-[#0079bf]"
            />
          </label>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            disabled={!title.trim()}
            className="rounded-md bg-[#0079bf] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#026aa7] disabled:cursor-not-allowed disabled:opacity-50"
          >
            保存
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-[#5e6c84] hover:text-[#172b4d]"
          >
            キャンセル
          </button>
          <button
            type="button"
            onClick={() => onDelete(card)}
            className="ml-auto text-sm text-[#bf2600] hover:text-[#943126]"
          >
            削除
          </button>
        </div>
      </form>
    </div>
  )
}
