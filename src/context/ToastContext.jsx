import { createContext, useCallback, useContext, useState } from 'react'
const Ctx = createContext()
export const useToast = () => useContext(Ctx)
export function ToastProvider({ children }) {
  const [items, setItems] = useState([])
  const push = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    setItems(i => [...i, { id, message, type }])
    setTimeout(() => setItems(i => i.filter(t => t.id !== id)), 3500)
  }, [])
  return (<Ctx.Provider value={push}>{children}
    <div className="fixed bottom-4 right-4 z-[60] space-y-2" role="status" aria-live="polite">
      {items.map(t => <div key={t.id} className={`rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${t.type === 'error' ? 'bg-red-600' : 'bg-ink dark:bg-brand'}`}>{t.message}</div>)}
    </div></Ctx.Provider>)
}
