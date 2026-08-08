import type { Card, ListId } from '../types/card'
import { BoardColumn } from './BoardColumn'

const LISTS: { id: ListId; label: string }[] = [
  { id: 'TODO', label: '未着手' },
  { id: 'IN_PROGRESS', label: '進行中' },
  { id: 'DONE', label: '完了' },
]

interface BoardProps {
  cards: Card[]
  onCreateCard: (listId: ListId, title: string, description?: string) => void
}

export function Board({ cards, onCreateCard }: BoardProps) {
  return (
    <main className="flex items-start gap-4 overflow-x-auto p-5">
      {LISTS.map((list) => (
        <BoardColumn
          key={list.id}
          title={list.label}
          cards={cards.filter((card) => card.listId === list.id)}
          onCreateCard={(title, description) => onCreateCard(list.id, title, description)}
        />
      ))}
    </main>
  )
}
