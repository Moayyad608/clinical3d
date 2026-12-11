import { useState } from 'react'
import { AlertTriangle, BookOpen, ExternalLink, GitCompare, Lightbulb, Stethoscope, Activity, Play } from 'lucide-react'
import type { OrganClinicalModule } from '../types/clinical'
import Simulator from './Simulator'
import { PLANNED_SCOPE } from '../data/organs'

const TABS = [
  { id: 'bedside', label: 'Bedside approach', icon: Stethoscope },
  { id: 'pathologies', label: 'Core pathologies', icon: Activity },
  { id: 'differentials', label: 'Differentials matrix', icon: GitCompare },
  { id: 'pearls', label: 'Pearls & pitfalls', icon: Lightbulb },
  { id: 'simulator', label: 'Simulator', icon: Play },
  { id: 'references', label: 'References', icon: BookOpen }
] as const
type TabId = (typeof TABS)[number]['id']

const card = 'rounded-lg border border-slate-200 bg-white p-4 dark:border-ink-700 dark:bg-ink-900'
const h3 = 'mb-2 text-sm font-semibold text-slate-900 dark:text-white'
const li = 'text-sm leading-relaxed text-slate-700 dark:text-slate-300'

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5">{items.map(i => <li key={i} className={li}>{i}</li>)}</ul>
)

function Bedside({ m }: { m: OrganClinicalModule }) {
  return (
    <div className="space-y-4">
      {m.bedside.steps.map((s, i) => (
        <div key={s.title} className={card}>
          <p className="mb-1 text-xs font-medium text-teal">Step {i + 1}: {s.phase}</p>
          <h3 className={h3}>{s.title}</h3>
          <List items={s.items} />
        </div>
      ))}
      <div className={card}>
        <p className="mb-1 text-xs font-medium text-teal">Step 5: Decide</p>
        <h3 className={h3}>Next best step</h3>
        <div className="space-y-2">
          {m.bedside.nextBestStep.map(b => (
            <div key={b.when} className={`rounded-md border-l-4 p-3 ${b.urgent ? 'border-pulse bg-red-50 dark:bg-red-950/30' : 'border-teal bg-slate-50 dark:bg-ink-800'}`}>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">If: {b.when}</p>
              <p className={li}>Then: {b.action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Pathologies({ m }: { m: OrganClinicalModule }) {
  const [id, setId] = useState(m.pathologies[0].id)
  const p = m.pathologies.find(x => x.id === id) ?? m.pathologies[0]
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {m.pathologies.map(x => (
          <button key={x.id} role="tab" aria-selected={x.id === p.id} onClick={() => setId(x.id)}
            className={`rounded-full px-3 py-1 text-sm ${x.id === p.id ? 'bg-teal text-ink-950 font-semibold' : 'bg-slate-200 text-slate-700 dark:bg-ink-700 dark:text-slate-200'}`}>
            {x.name.split(' (')[0]}
          </button>
        ))}
      </div>
      <div className={card}><h3 className={h3}>{p.name}</h3><p className={li}>{p.definition}</p></div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className={card}><h3 className={h3}>Etiology</h3><List items={p.etiology} /></div>
        <div className={card}><h3 className={h3}>Risk factors</h3><List items={p.riskFactors} /></div>
      </div>
      <div className={card}>
        <h3 className={h3}>Pathophysiology to symptom link</h3>
        <div className="overflow-x-auto"><table className="w-full text-left text-sm">
          <thead><tr className="text-slate-500 dark:text-slate-400"><th className="pb-1 pr-3">Mechanism</th><th className="pb-1">Clinical sign</th></tr></thead>
          <tbody>{p.pathophysiology.map(r => (
            <tr key={r.mechanism} className="border-t border-slate-200 align-top dark:border-ink-700">
              <td className={`py-2 pr-3 ${li}`}>{r.mechanism}</td><td className={`py-2 font-medium text-slate-900 dark:text-white`}>{r.sign}</td></tr>))}</tbody>
        </table></div>
      </div>
      <div className={card}>
        <h3 className={h3}>Diagnostic criteria</h3><List items={p.diagnostics.criteria} />
        <h3 className={`${h3} mt-3`}>Cutoffs and thresholds</h3><List items={p.diagnostics.cutoffs} />
        <p className="mt-3 rounded bg-slate-100 p-2 text-sm text-slate-800 dark:bg-ink-800 dark:text-slate-100"><strong>Gold standard:</strong> {p.diagnostics.goldStandard}</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={`${card} border-t-4 border-t-pulse`}><h3 className={h3}>Acute stabilization</h3><List items={p.management.acute} /></div>
        <div className={`${card} border-t-4 border-t-teal`}><h3 className={h3}>Definitive therapy</h3><List items={p.management.definitive} /></div>
        <div className={`${card} border-t-4 border-t-amber-500`}><h3 className={h3}>Interventional and surgical criteria</h3><List items={p.management.interventional} /></div>
      </div>
    </div>
  )
}

function Differentials({ m }: { m: OrganClinicalModule }) {
  const cols = ['Condition', 'Key distinguishing history', 'Pathognomonic exam findings', 'ECG / lab markers', 'First-line imaging', 'Gold-standard imaging', 'Critical contraindications'] as const
  return (
    <div className={card}>
      <h3 className={h3}>{m.differentials.title}</h3>
      <div className="overflow-x-auto">
        <table className="min-w-[1100px] text-left text-xs">
          <thead><tr>{cols.map((c, i) => (
            <th key={c} className={`sticky top-0 bg-slate-100 px-2 py-2 font-semibold text-slate-800 dark:bg-ink-800 dark:text-slate-100 ${i === 0 ? 'left-0 z-10' : ''}`}>{c}</th>))}</tr></thead>
          <tbody>{m.differentials.rows.map(r => (
            <tr key={r.condition} className="border-t border-slate-200 align-top dark:border-ink-700">
              <th className="sticky left-0 bg-white px-2 py-2 font-semibold text-slate-900 dark:bg-ink-900 dark:text-white">{r.condition}</th>
              {[r.history, r.exam, r.ecgLabs, r.imagingFirstLine, r.imagingGoldStandard].map((v, i) => <td key={i} className="px-2 py-2 text-slate-700 dark:text-slate-300">{v}</td>)}
              <td className="bg-red-50 px-2 py-2 text-red-900 dark:bg-red-950/30 dark:text-red-200">{r.contraindications}</td>
            </tr>))}</tbody>
        </table>
      </div>
    </div>
  )
}

function Pearls({ m }: { m: OrganClinicalModule }) {
  return (
    <div className="space-y-4">
      <div className={card}><h3 className={h3}>High-yield pearls</h3><List items={m.pearls} /></div>
      <div className={card}>
        <h3 className={`${h3} flex items-center gap-1.5`}><AlertTriangle size={16} className="text-amber-500" /> Diagnostic traps</h3>
        <div className="space-y-3">{m.pitfalls.map(p => (
          <div key={p.trap} className="rounded-md bg-slate-50 p-3 dark:bg-ink-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{p.trap}</p>
            <p className={li}><strong>Why it misleads:</strong> {p.why}</p>
            <p className={li}><strong>Instead:</strong> {p.fix}</p>
          </div>))}</div>
      </div>
    </div>
  )
}

function References({ m }: { m: OrganClinicalModule }) {
  return (
    <div className={card}>
      <h3 className={h3}>Guidelines and search links</h3>
      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">Links open live PubMed or UpToDate searches for the named document; verify against the current published version.</p>
      <ul className="space-y-2">{m.references.map(r => (
        <li key={r.title}>
          <a href={r.url} target="_blank" rel="noreferrer" className="group flex items-start gap-2 rounded p-2 hover:bg-slate-100 dark:hover:bg-ink-800">
            <ExternalLink size={14} className="mt-1 shrink-0 text-teal" />
            <span className="text-sm text-slate-800 dark:text-slate-100"><span className="font-medium group-hover:underline">{r.title}</span>
              <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">{r.kind}: {r.source}</span></span>
          </a>
        </li>))}</ul>
    </div>
  )
}

export default function Workspace({ module, organLabel, organId }: { module: OrganClinicalModule | null; organLabel: string | null; organId: string | null }) {
  const [tab, setTab] = useState<TabId>('bedside')

  if (!module) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center">
        <div className="max-w-sm">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{organLabel ? `${organLabel}: no clinical module yet` : 'Select an organ'}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {organLabel
              ? `Add src/data/organs/${organId}.ts exporting an OrganClinicalModule and register it in src/data/organs/index.ts.${organId && PLANNED_SCOPE[organId] ? ' Planned scope: ' + PLANNED_SCOPE[organId] : ''}`
              : 'Click the heart in the 3D view or open the organ index to start with the Heart module.'}
          </p>
        </div>
      </div>
    )
  }
  return (
    <div className="flex h-full flex-col">
      <header className="border-b border-slate-200 px-5 pt-4 dark:border-ink-700">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{module.name}</h1>
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">{module.presentation}</p>
        <nav className="-mb-px flex gap-1 overflow-x-auto" role="tablist">
          {TABS.map(t => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-sm ${tab === t.id ? 'border-teal font-semibold text-teal' : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`}>
              <t.icon size={15} />{t.label}
            </button>))}
        </nav>
      </header>
      <div className="flex-1 overflow-y-auto p-5">
        {tab === 'bedside' && <Bedside m={module} />}
        {tab === 'pathologies' && <Pathologies m={module} />}
        {tab === 'differentials' && <Differentials m={module} />}
        {tab === 'pearls' && <Pearls m={module} />}
        {tab === 'simulator' && <Simulator key={module.id} cases={module.cases} />}
        {tab === 'references' && <References m={module} />}
      </div>
    </div>
  )
}
