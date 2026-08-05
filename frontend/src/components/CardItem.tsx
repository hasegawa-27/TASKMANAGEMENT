import type { Card } from '../types/card'

interface CardItemProps {
  card: Card
}

export function CardItem({ card }: CardItemProps) {
  return (
    <div className="rounded-md bg-white px-3 py-2.5 text-sm shadow-[0_1px_0_rgba(9,30,66,0.25)]">
      <div className="leading-snug break-words text-[#172b4d]">{card.title}</div>
      {card.description && (
        <div className="mt-1 truncate text-xs text-[#5e6c84]">{card.description}</div>
      )}
    </div>
  )
}
