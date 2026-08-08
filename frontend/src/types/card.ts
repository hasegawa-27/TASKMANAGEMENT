export type ListId = 'TODO' | 'IN_PROGRESS' | 'DONE'

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Card {
  id: string
  title: string
  description: string | null
  listId: ListId
  priority: Priority
  dueDate: string | null
  position: number
  createdAt: string
  updatedAt: string
}

export interface CreateCardInput {
  title: string
  description?: string
  listId: ListId
  priority?: Priority
  dueDate?: string
}

export interface UpdateCardInput {
  title: string
  description?: string
  priority: Priority
  dueDate?: string
}

export interface MoveCardInput {
  listId: ListId
  position: number
}
