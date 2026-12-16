import { createRoot } from 'react-dom/client'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <main className="grid min-h-dvh place-content-center bg-slate-950 p-6 text-slate-50">
    <h1 className="text-4xl font-semibold tracking-tight">MTG Inventory</h1>
  </main>,
)
