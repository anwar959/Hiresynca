import { httpClient } from './httpClient'
import type { Karyawan } from '../types/karyawan'

type KaryawanPayload = Omit<Karyawan, 'id'>
type PaginatedResponse<T> = {
  data: T[]
  page: number
  limit: number
  total: number
  total_pages: number
}

export const getKaryawan = async () => {
  const response = await httpClient.get<
    Karyawan[] | PaginatedResponse<Karyawan>
  >('/karyawan')
  return Array.isArray(response.data) ? response.data : response.data.data
}

export const createKaryawan = async (payload: KaryawanPayload) => {
  const response = await httpClient.post<Karyawan>('/karyawan', payload)
  return response.data
}

export const updateKaryawan = async (id: number, payload: KaryawanPayload) => {
  const response = await httpClient.put<Karyawan>(`/karyawan/${id}`, payload)
  return response.data
}

export const deleteKaryawan = async (id: number) => {
  await httpClient.delete(`/karyawan/${id}`)
}
