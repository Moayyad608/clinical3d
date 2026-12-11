import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import ViewerPanel from './components/ViewerPanel'
import Workspace from './components/Workspace'
import { organModules } from './data/organs'
import { organById } from './scene/organCatalog'

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>('heart')
  const [dark, setDark] = useState(true)
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])

  return (
    <div className="relative grid h-full grid-rows-[40vh_1fr] bg-slate-50 dark:bg-ink-950 lg:grid-cols-[40%_60%] lg:grid-rows-1">
      <ViewerPanel selectedId={selectedId} onSelect={setSelectedId} />
      <main className="min-h-0 border-l border-slate-200 dark:border-ink-700">
        <Workspace module={selectedId ? organModules[selectedId] ?? null : null} organLabel={organById(selectedId)?.label ?? null} organId={selectedId} />
      </main>
      <button onClick={() => setDark(d => !d)} aria-label="Toggle dark mode"
        className="absolute right-4 top-4 z-30 rounded-full bg-slate-200 p-2 text-slate-800 dark:bg-ink-700 dark:text-slate-100">
        {dark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  )
}
