import { createContext, useContext, useState } from 'react'
import { authService } from '../services/authService'
const Ctx = createContext()
export const useAuth = () => useContext(Ctx)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getSession())
  const signIn = async creds => setUser(await authService.signIn(creds))
  const signOut = async () => { await authService.signOut(); setUser(null) }
  return <Ctx.Provider value={{ user, signIn, signOut }}>{children}</Ctx.Provider>
}
