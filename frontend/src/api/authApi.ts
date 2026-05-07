import { httpClient } from './httpClient'

export type LoginPayload = {
  email: string
  password: string
}

type LoginResponse = {
  accessToken?: string
  token?: string
  access_token?: string
  data?: {
    accessToken?: string
    token?: string
    access_token?: string
  }
}

export const login = async (payload: LoginPayload) => {
  const response = await httpClient.post<LoginResponse | string>('/login', payload)
  const headerToken =
    response.headers?.authorization ?? response.headers?.Authorization
  const dataToken =
    typeof response.data === 'string'
      ? response.data
      : response.data.accessToken ??
        response.data.token ??
        response.data.access_token ??
        response.data.data?.accessToken ??
        response.data.data?.token ??
        response.data.data?.access_token
  const accessToken = dataToken ?? headerToken?.replace(/^Bearer\s+/i, '')
  if (!accessToken) {
    throw new Error('Token tidak ditemukan dari server')
  }
  return accessToken
}
