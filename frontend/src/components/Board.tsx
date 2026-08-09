import {
  closestCorners,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import type { Card, ListId, MoveCardInput } from '../types/card'
import { BoardColumn } from './BoardColumn'

const LISTS: { id: ListId; label: string }[] = [
  { id: 'TODO', label: '未着手' },
  { id: 'IN_PROGRESS', label: '進行中' },
  { id: 'DONE', label: '完了' },
]

interface BoardProps {
  cards: Card[]
  onCreateCard: (listId: ListId, title: string, description?: string) => void
  onSelectCard: (card: Card) => void
  onDeleteCard: (card: Card) => void
  onMoveCard: (id: string, input: MoveCardInput) => void
  dragDisabled?: boolean
}

export function Board({
  cards,
  onCreateCard,
  onSelectCard,
  onDeleteCard,
  onMoveCard,
  dragDisabled,
}: BoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
  )

  const cardsByList = (listId: ListId) =>
    cards.filter((card) => card.listId === listId).sort((a, b) => a.position - b.position)

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const activeCard = cards.find((card) => card.id === active.id)
    if (!activeCard) return

    const overId = String(over.id)
    const destListId = overId.startsWith('column-')
      ? (overId.replace('column-', '') as ListId)
      : ((over.data.current?.listId as ListId | undefined) ?? activeCard.listId)

    const destSiblings = cardsByList(destListId).filter((card) => card.id !== activeCard.id)
    const destIndex = overId.startsWith('column-')
      ? destSiblings.length
      : Math.max(0, destSiblings.findIndex((card) => card.id === overId))

    if (destListId === activeCard.listId && destIndex === activeCard.position) return

    onMoveCard(activeCard.id, { listId: destListId, position: destIndex })
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <main className="flex items-start gap-4 overflow-x-auto p-5">
        {LISTS.map((list) => (
          <BoardColumn
            key={list.id}
            listId={list.id}
            title={list.label}
            cards={cardsByList(list.id)}
            onCreateCard={(title, description) => onCreateCard(list.id, title, description)}
            onSelectCard={onSelectCard}
            onDeleteCard={onDeleteCard}
            dragDisabled={dragDisabled}
          />
        ))}
      </main>
    </DndContext>
  )
}
