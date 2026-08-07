import type { Card } from '../types/card'
import { CardItem } from './CardItem'

interface BoardColumnProps {
  title: string
  cards: Card[]
}

export function BoardColumn({ title, cards }: BoardColumnProps) {
  return (
    <section className="flex max-h-[calc(100vh-140px)] w-[272px] flex-none flex-col rounded-lg bg-[#ebecf0] p-2.5">
      <div className="flex items-center justify-between px-1.5 pb-2.5">
        <span className="text-sm font-semibold text-[#172b4d]">{title}</span>
        <span className="rounded-full bg-black/8 px-2 py-0.5 text-xs text-[#5e6c84]">
          {cards.length}
        </span>
      </div>
      <div className="flex flex-col gap-2 overflow-y-auto pb-1">
        {cards.length === 0 ? (
          <p className="px-1.5 text-xs text-[#5e6c84]">該当するカードがありません</p>
        ) : (
          cards.map((card) => <CardItem key={card.id} card={card} />)
        )}
      </div>
    </section>
  )
}
