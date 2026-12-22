import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { login as loginRequest } from '../../api/auth'
import { tokenStorage } from '../../api/http'

interface Session { email: string; expiresAt: string }
interface AuthValue {
  email: string | null
  isLoggedIn: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const SESSION_KEY = 'll_admin_session'

// Read the saved session and drop it if the token already expired.
function loadSession(): Session | null {
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw || !tokenStorage.get()) return null
  const session: Session = JSON.parse(raw)
  return new Date(session.expiresAt).getTime() > Date.now() ? session : null
}

const AuthContext = createContext<AuthValue>(null!)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(loadSession)

  const logout = useCallback(() => {
    tokenStorage.clear()
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }, [])

  const login = async (email: string, password: string) => {
    const result = await loginRequest(email, password)
    tokenStorage.set(result.token)
    const next = { email: result.email, expiresAt: result.expiresAt }
    localStorage.setItem(SESSION_KEY, JSON.stringify(next))
    setSession(next)
  }

  // Log out automatically when the token expires
  useEffect(() => {
    if (!session) return
    const msLeft = new Date(session.expiresAt).getTime() - Date.now()
    const timer = setTimeout(logout, Math.min(Math.max(msLeft, 0), 2_147_000_000))
    return () => clearTimeout(timer)
  }, [session, logout])

  return (
    <AuthContext.Provider value={{ email: session?.email ?? null, isLoggedIn: !!session, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
