export type ListId = 'TODO' | 'IN_PROGRESS' | 'DONE'

export interface Card {
  id: string
  title: string
  description: string | null
  listId: ListId
  position: number
  createdAt: string
  updatedAt: string
}

export interface CreateCardInput {
  title: string
  description?: string
  listId: ListId
}
