import { apiClient } from './client'
import type { Card, CreateCardInput, MoveCardInput, UpdateCardInput } from '../types/card'

export async function fetchCards(keyword?: string): Promise<Card[]> {
  const { data } = await apiClient.get<Card[]>('/api/cards', {
    params: keyword ? { keyword } : undefined,
  })
  return data
}

export async function createCard(input: CreateCardInput): Promise<Card> {
  const { data } = await apiClient.post<Card>('/api/cards', input)
  return data
}

export async function updateCard(id: string, input: UpdateCardInput): Promise<Card> {
  const { data } = await apiClient.put<Card>(`/api/cards/${id}`, input)
  return data
}

export async function moveCard(id: string, input: MoveCardInput): Promise<Card[]> {
  const { data } = await apiClient.patch<Card[]>(`/api/cards/${id}/move`, input)
  return data
}

export async function deleteCard(id: string): Promise<void> {
  await apiClient.delete(`/api/cards/${id}`)
}
