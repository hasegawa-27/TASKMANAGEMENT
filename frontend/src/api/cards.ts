import { apiClient } from './client'
import type { Card } from '../types/card'

export async function fetchCards(keyword?: string): Promise<Card[]> {
  const { data } = await apiClient.get<Card[]>('/api/cards', {
    params: keyword ? { keyword } : undefined,
  })
  return data
}
