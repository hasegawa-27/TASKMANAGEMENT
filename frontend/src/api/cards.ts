import { apiClient } from './client'
import type { Card, CreateCardInput } from '../types/card'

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
