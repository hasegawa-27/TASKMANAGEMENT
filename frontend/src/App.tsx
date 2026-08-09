import { useCallback, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCard, deleteCard, fetchCards, moveCard, updateCard } from './api/cards'
import type { Card, ListId, MoveCardInput, UpdateCardInput } from './types/card'
import { SearchBar } from './components/SearchBar'
import { Board } from './components/Board'
import { CardDetailModal } from './components/CardDetailModal'
import { ConfirmDialog } from './components/ConfirmDialog'
import { Alert, type AlertType } from './components/Alert'

function moveCardInArray(cards: Card[], id: string, input: MoveCardInput): Card[] {
  const moving = cards.find((card) => card.id === id)
  if (!moving) return cards

  const others = cards.filter((card) => card.id !== id)
  const destSiblings = others
    .filter((card) => card.listId === input.listId)
    .sort((a, b) => a.position - b.position)
  const insertBeforeId = destSiblings[input.position]?.id
  const insertIndex = insertBeforeId
    ? others.findIndex((card) => card.id === insertBeforeId)
    : others.length

  const updatedMoving: Card = { ...moving, listId: input.listId, position: input.position }
  const result = [...others]
  result.splice(insertIndex, 0, updatedMoving)
  return result
}

function App() {
  const [keyword, setKeyword] = useState('')
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null)
  const [pendingDeleteCard, setPendingDeleteCard] = useState<Card | null>(null)
  const [alert, setAlert] = useState<{ type: AlertType; message: string } | null>(null)
  const queryClient = useQueryClient()

  const { data: cards, isLoading, isError } = useQuery({
    queryKey: ['cards', keyword],
    queryFn: () => fetchCards(keyword || undefined),
  })

  const createCardMutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cards'] }),
  })

  const updateCardMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateCardInput }) => updateCard(id, input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cards'] })
      setSelectedCardId(null)
    },
  })

  const deleteCardMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ['cards'] })
      setSelectedCardId((prev) => (prev === id ? null : prev))
      setPendingDeleteCard(null)
      setAlert({ type: 'success', message: 'カードを削除しました' })
    },
    onError: () => {
      setPendingDeleteCard(null)
      setAlert({ type: 'error', message: 'カードの削除に失敗しました' })
    },
  })

  const moveCardMutation = useMutation({
    mutationFn: ({ id, input }: { id: string; input: MoveCardInput }) => moveCard(id, input),
    onMutate: async ({ id, input }) => {
      const queryKey = ['cards', keyword]
      await queryClient.cancelQueries({ queryKey })
      const previous = queryClient.getQueryData<Card[]>(queryKey)
      if (previous) {
        queryClient.setQueryData<Card[]>(queryKey, moveCardInArray(previous, id, input))
      }
      return { previous }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['cards', keyword], context.previous)
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['cards', keyword], data)
    },
  })

  const handleSearch = useCallback((value: string) => setKeyword(value), [])
  const handleCreateCard = useCallback(
    (listId: ListId, title: string, description?: string) => {
      createCardMutation.mutate({ listId, title, description })
    },
    [createCardMutation],
  )
  const handleMoveCard = useCallback(
    (id: string, input: MoveCardInput) => moveCardMutation.mutate({ id, input }),
    [moveCardMutation],
  )
  const handleSaveCard = useCallback(
    (id: string, input: UpdateCardInput) => updateCardMutation.mutate({ id, input }),
    [updateCardMutation],
  )
  const handleRequestDelete = useCallback((card: Card) => setPendingDeleteCard(card), [])
  const handleCancelDelete = useCallback(() => setPendingDeleteCard(null), [])
  const handleConfirmDelete = useCallback(() => {
    if (pendingDeleteCard) deleteCardMutation.mutate(pendingDeleteCard.id)
  }, [pendingDeleteCard, deleteCardMutation])

  const selectedCard = cards?.find((card) => card.id === selectedCardId) ?? null

  return (
    <div className="min-h-screen bg-[#0079bf]">
      <header className="flex items-center justify-between gap-4 px-6 py-4">
        <h1 className="text-xl font-bold text-white">タスク管理アプリ</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      {isLoading && <p className="px-6 text-white">読み込み中...</p>}
      {isError && <p className="px-6 text-white">カードの取得に失敗しました。</p>}
      {cards && (
        <Board
          cards={cards}
          onCreateCard={handleCreateCard}
          onSelectCard={(card) => setSelectedCardId(card.id)}
          onDeleteCard={handleRequestDelete}
          onMoveCard={handleMoveCard}
          dragDisabled={!!keyword}
        />
      )}

      {selectedCard && (
        <CardDetailModal
          key={selectedCard.id}
          card={selectedCard}
          onClose={() => setSelectedCardId(null)}
          onSave={handleSaveCard}
          onDelete={handleRequestDelete}
        />
      )}

      {pendingDeleteCard && (
        <ConfirmDialog
          title="カードを削除しますか？"
          message={`「${pendingDeleteCard.title}」を削除します。この操作は取り消せません。`}
          isLoading={deleteCardMutation.isPending}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}

      {alert && (
        <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />
      )}
    </div>
  )
}

export default App
