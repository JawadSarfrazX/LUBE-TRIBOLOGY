// MOCK auth. Replace the body of these functions with Firebase/Supabase calls; keep the signatures.
const KEY = 'session'
const MOCK_USER = { id: 'u1', name: 'Isaac Fox', email: 'admin@loadline.test', role: 'Operations Manager' }
const wait = ms => new Promise(r => setTimeout(r, ms))
export const authService = {
  async signIn({ email, password, remember }) {
    await wait(600)
    if (email.toLowerCase() !== MOCK_USER.email || password !== 'Password123') throw new Error('Email or password is incorrect.')
    ;(remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(MOCK_USER))
    return MOCK_USER
  },
  async signOut() { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY) },
  getSession() { try { return JSON.parse(localStorage.getItem(KEY) || sessionStorage.getItem(KEY)) } catch { return null } },
  async resetPassword() { await wait(400) }
}
