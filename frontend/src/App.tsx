import { useCallback, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCard, fetchCards } from './api/cards'
import type { ListId } from './types/card'
import { SearchBar } from './components/SearchBar'
import { Board } from './components/Board'

function App() {
  const [keyword, setKeyword] = useState('')
  const queryClient = useQueryClient()

  const { data: cards, isLoading, isError } = useQuery({
    queryKey: ['cards', keyword],
    queryFn: () => fetchCards(keyword || undefined),
  })

  const createCardMutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cards'] }),
  })

  const handleSearch = useCallback((value: string) => setKeyword(value), [])
  const handleCreateCard = useCallback(
    (listId: ListId, title: string, description?: string) => {
      createCardMutation.mutate({ listId, title, description })
    },
    [createCardMutation],
  )

  return (
    <div className="min-h-screen bg-[#0079bf]">
      <header className="flex items-center justify-between gap-4 px-6 py-4">
        <h1 className="text-xl font-bold text-white">タスク管理アプリ</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      {isLoading && <p className="px-6 text-white">読み込み中...</p>}
      {isError && <p className="px-6 text-white">カードの取得に失敗しました。</p>}
      {cards && <Board cards={cards} onCreateCard={handleCreateCard} />}
    </div>
  )
}

export default App
