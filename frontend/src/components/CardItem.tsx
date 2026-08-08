import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Card, Priority } from '../types/card'

interface CardItemProps {
  card: Card
  onSelect: (card: Card) => void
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

export function CardItem({ card, onSelect, dragDisabled }: CardItemProps) {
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
      className="cursor-pointer rounded-md bg-white px-3 py-2.5 text-sm shadow-[0_1px_0_rgba(9,30,66,0.25)]"
    >
      <div className="leading-snug break-words text-[#172b4d]">{card.title}</div>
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
