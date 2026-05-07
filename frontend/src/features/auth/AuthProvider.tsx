import type { ReactNode } from 'react'
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { AUTH_EVENT } from '../../api/httpClient'
import { login as loginRequest } from '../../api/authApi'

export type AuthContextValue = {
  token: string | null
  userEmail: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  clearError: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
)

const TOKEN_KEY = 'accessToken'
const EMAIL_KEY = 'userEmail'

type Props = {
  children: ReactNode
}

const AuthProvider = ({ children }: Props) => {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem(TOKEN_KEY),
  )
  const [userEmail, setUserEmail] = useState<string | null>(
    localStorage.getItem(EMAIL_KEY),
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(EMAIL_KEY)
    setToken(null)
    setUserEmail(null)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const accessToken = await loginRequest({ email, password })
      localStorage.setItem(TOKEN_KEY, accessToken)
      localStorage.setItem(EMAIL_KEY, email)
      setToken(accessToken)
      setUserEmail(email)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Login gagal, coba lagi.'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  useEffect(() => {
    const handleUnauthorized = () => logout()
    window.addEventListener(AUTH_EVENT, handleUnauthorized)
    return () => window.removeEventListener(AUTH_EVENT, handleUnauthorized)
  }, [logout])

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      userEmail,
      isAuthenticated: Boolean(token),
      isLoading,
      error,
      login,
      logout,
      clearError,
    }),
    [token, userEmail, isLoading, error, login, logout, clearError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
