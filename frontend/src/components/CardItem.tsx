import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Card, Priority } from '../types/card'

interface CardItemProps {
  card: Card
  onSelect: (card: Card) => void
  onDelete: (card: Card) => void
  dragDisabled?: boolean
}

const PRIORITY_STYLES: Record<Priority, { label: string; className: string }> = {
  LOW: { label: '低', className: 'bg-[#e3fcef] text-[#0f7b4e]' },
  MEDIUM: { label: '中', className: 'bg-[#fff8e1] text-[#946200]' },
  HIGH: { label: '高', className: 'bg-[#ffebe6] text-[#bf2600]' },
}

function formatDate(dueDate: string) {
  const [, month, day] = dueDate.split('-')
  return `${month}/${day}`
}

export function CardItem({ card, onSelect, onDelete, dragDisabled }: CardItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { listId: card.listId },
    disabled: dragDisabled,
  })

  const priorityStyle = PRIORITY_STYLES[card.priority]

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onSelect(card)}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      className="group relative cursor-pointer rounded-md bg-white px-3 py-2.5 text-sm shadow-[0_1px_0_rgba(9,30,66,0.25)]"
    >
      <button
        type="button"
        aria-label="カードを削除"
        title="カードを削除"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(card)
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className="absolute right-1.5 top-1.5 rounded p-1 text-[#6b778c] opacity-0 transition-opacity duration-150 hover:bg-[#091e420f] hover:text-[#bf2600] focus:opacity-100 focus-visible:ring-2 focus-visible:ring-[#0079bf] group-hover:opacity-100"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2 4h12M6.5 4V2.5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1V4M6 7v4.5M10 7v4.5M3.5 4l.6 8.4a1 1 0 0 0 1 .93h5.8a1 1 0 0 0 1-.93l.6-8.4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="pr-5 leading-snug break-words text-[#172b4d]">{card.title}</div>
      {card.description && (
        <div className="mt-1 truncate text-xs text-[#5e6c84]">{card.description}</div>
      )}
      <div className="mt-1.5 flex items-center gap-2">
        <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${priorityStyle.className}`}>
          {priorityStyle.label}
        </span>
        {card.dueDate && (
          <span className="text-xs text-[#5e6c84]">期限: {formatDate(card.dueDate)}</span>
        )}
      </div>
    </div>
  )
}
