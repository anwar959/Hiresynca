import { httpClient } from './httpClient'
import type { Tlog } from '../types/tlog'

type TlogPayload = Omit<Tlog, 'id'>
type PaginatedResponse<T> = {
  data: T[]
  page: number
  limit: number
  total: number
  total_pages: number
}

export const getTlog = async () => {
  const response = await httpClient.get<Tlog[] | PaginatedResponse<Tlog>>(
    '/tlog',
  )
  return Array.isArray(response.data) ? response.data : response.data.data
}

export const createTlog = async (payload: TlogPayload) => {
  const response = await httpClient.post<Tlog>('/tlog', payload)
  return response.data
}

export const updateTlog = async (id: number, payload: TlogPayload) => {
  const response = await httpClient.put<Tlog>(`/tlog/${id}`, payload)
  return response.data
}

export const deleteTlog = async (id: number) => {
  await httpClient.delete(`/tlog/${id}`)
}
