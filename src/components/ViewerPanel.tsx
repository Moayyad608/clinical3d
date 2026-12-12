import { useState } from 'react'
import { Activity, Bone, List, Maximize2, RefreshCw, RotateCcw, X } from 'lucide-react'
import type { AtlasUiStatus } from '../scene/glbConfig'
import BodyScene from '../scene/BodyScene'
import { ORGANS, SYSTEMS, organById } from '../scene/organCatalog'
import { organModules } from '../data/organs'
import type { SystemId } from '../types/clinical'

interface Props { selectedId: string | null; onSelect: (id: string | null) => void }

export default function ViewerPanel({ selectedId, onSelect }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [system, setSystem] = useState<SystemId | 'all'>('all')
  const [skin, setSkin] = useState(0.18)
  const [showSkeleton, setShowSkeleton] = useState(true)
  const [normalize, setNormalize] = useState(false)
  const [showVasc, setShowVasc] = useState(false)
  const [flip, setFlip] = useState(false)
  const [atlas, setAtlas] = useState<AtlasUiStatus | null>(null)
  const [resetKey, setResetKey] = useState(0)
  const [drawer, setDrawer] = useState(false)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const hovered = organById(hoveredId)

  const reset = () => { onSelect(null); setResetKey(k => k + 1) }

  return (
    <section className="relative h-full bg-gradient-to-b from-slate-100 to-slate-300 dark:from-ink-900 dark:to-ink-950"
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setMouse({ x: e.clientX - r.left, y: e.clientY - r.top }) }}>
      <BodyScene selectedId={selectedId} hoveredId={hoveredId} system={system} skinOpacity={skin} showSkeleton={showSkeleton} normalize={normalize} showVasculature={showVasc} flip={flip} onStatus={setAtlas} resetKey={resetKey}
        onSelect={id => onSelect(id)} onHover={setHoveredId} />

      {hovered && (
        <div className="pointer-events-none absolute z-20 rounded-md bg-slate-900/95 px-2.5 py-1.5 text-xs text-white shadow-lg ring-1 ring-white/10"
          style={{ left: mouse.x + 14, top: mouse.y + 14 }}>
          <span className="font-semibold">{hovered.label}</span>
          <span className="ml-2 text-slate-400">{organModules[hovered.id] ? 'Click to open module' : 'Module not authored yet'}</span>
        </div>
      )}

      <div className="absolute left-3 top-3 right-3 flex flex-wrap items-center gap-2">
        <button onClick={() => setDrawer(d => !d)} aria-expanded={drawer}
          className="flex items-center gap-1.5 rounded-md bg-white/90 px-3 py-1.5 text-sm font-medium text-slate-800 shadow dark:bg-ink-800/95 dark:text-slate-100">
          <List size={16} /> Organ index
        </button>
        <select aria-label="System filter" value={system} onChange={e => setSystem(e.target.value as SystemId | 'all')}
          className="rounded-md bg-white/90 px-2 py-1.5 text-sm text-slate-800 shadow dark:bg-ink-800/95 dark:text-slate-100">
          {SYSTEMS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
        <button onClick={reset} className="ml-auto flex items-center gap-1.5 rounded-md bg-white/90 px-3 py-1.5 text-sm font-medium text-slate-800 shadow dark:bg-ink-800/95 dark:text-slate-100">
          <RotateCcw size={16} /> Reset view
        </button>
      </div>

      {drawer && (
        <aside className="absolute left-3 top-14 z-10 w-56 rounded-lg bg-white/95 p-2 shadow-xl dark:bg-ink-800/95">
          <div className="mb-1 flex items-center justify-between px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Select an organ <button aria-label="Close organ index" onClick={() => setDrawer(false)}><X size={14} /></button>
          </div>
          {ORGANS.map(o => (
            <button key={o.id} onClick={() => { onSelect(o.id); setDrawer(false) }}
              className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm ${selectedId === o.id ? 'bg-teal/20 text-teal' : 'text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-ink-700'}`}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: o.color }} />{o.label}
              {!organModules[o.id] && <span className="ml-auto text-[10px] text-slate-400">no module</span>}
            </button>
          ))}
        </aside>
      )}

      {atlas && (
        <div className="pointer-events-none absolute bottom-24 left-3 z-10 max-w-[70%] rounded-md bg-slate-900/80 px-2.5 py-1.5 text-[11px] text-slate-100" role="status" aria-live="polite">
          {atlas.ready ? (
            atlas.real.length
              ? <>NIH HRA male models: {atlas.real.length} of {atlas.total} pieces loaded. Remaining pieces use procedural anatomy.</>
              : <>HRA models unavailable (offline or blocked): showing procedural anatomy.</>
          ) : (
            <>
              Streaming NIH Human Reference Atlas models... {atlas.percent}%
              <div className="mt-1 h-1 w-44 overflow-hidden rounded bg-white/20"><div className="h-full bg-teal transition-all" style={{ width: `${atlas.percent}%` }} /></div>
            </>
          )}
        </div>
      )}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-3 rounded-md bg-white/90 px-3 py-2 text-xs text-slate-700 shadow dark:bg-ink-800/95 dark:text-slate-200">
        <label className="flex flex-1 items-center gap-3">
          Skin opacity
          <input type="range" min={0} max={1} step={0.01} value={skin} onChange={e => setSkin(Number(e.target.value))} className="flex-1 accent-teal" />
          <span className="w-9 text-right tabular-nums">{Math.round(skin * 100)}%</span>
        </label>
        <button onClick={() => setShowSkeleton(v => !v)} aria-pressed={showSkeleton}
          className={`flex items-center gap-1.5 rounded px-2 py-1 font-medium ${showSkeleton ? 'bg-teal/20 text-teal' : 'bg-slate-200 text-slate-700 dark:bg-ink-700 dark:text-slate-200'}`}>
          <Bone size={14} /> Skeletal landmarks
        </button>
        <button onClick={() => setNormalize(v => !v)} aria-pressed={normalize}
          title="On: fit each .glb to its own anatomical position and scale (use when one organ comes from a different source). Off: align all files as one shared atlas frame."
          className={`flex items-center gap-1.5 rounded px-2 py-1 font-medium ${normalize ? 'bg-teal/20 text-teal' : 'bg-slate-200 text-slate-700 dark:bg-ink-700 dark:text-slate-200'}`}>
          <Maximize2 size={14} /> Normalize / Auto-Fit
        </button>
        <button onClick={() => setShowVasc(v => !v)} aria-pressed={showVasc} title="Blood vasculature context layer (streams on first use)"
          className={`flex items-center gap-1.5 rounded px-2 py-1 font-medium ${showVasc ? 'bg-teal/20 text-teal' : 'bg-slate-200 text-slate-700 dark:bg-ink-700 dark:text-slate-200'}`}>
          <Activity size={14} /> Vasculature
        </button>
        <button onClick={() => setFlip(v => !v)} aria-pressed={flip} title="Rotate the real atlas models 180 degrees if the body faces away from you"
          className={`flex items-center gap-1.5 rounded px-2 py-1 font-medium ${flip ? 'bg-teal/20 text-teal' : 'bg-slate-200 text-slate-700 dark:bg-ink-700 dark:text-slate-200'}`}>
          <RefreshCw size={14} /> Flip 180
        </button>
      </div>
    </section>
  )
}
