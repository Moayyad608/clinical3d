import { useMemo, useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import type { SimCase } from '../types/clinical'

const card = 'rounded-lg border border-slate-200 bg-white p-4 dark:border-ink-700 dark:bg-ink-900'
const body = 'text-sm leading-relaxed text-slate-700 dark:text-slate-300'

/** Seeded PRNG (mulberry32) so a given seed always yields the same order. */
function rng(seed: number) {
  let a = seed >>> 0
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
/** Fisher-Yates shuffle of option indices; picks are tracked by original index, not display position. */
function shuffled(n: number, seed: number) {
  const idx = Array.from({ length: n }, (_, i) => i)
  const rand = rng(seed)
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
  return idx
}

export default function Simulator({ cases }: { cases: SimCase[] }) {
  const [caseIdx, setCaseIdx] = useState(0)
  const [step, setStep] = useState(0)
  const [picks, setPicks] = useState<(number | null)[]>([null, null, null, null])
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 2 ** 32))
  const c = cases[caseIdx]
  const orders = useMemo(() => (c ? c.checkpoints.map((k, i) => shuffled(k.options.length, seed + i * 7919)) : []), [c, seed])

  if (!c) return <p className={body}>No simulation cases are available for this organ.</p>

  const cp = c.checkpoints[Math.min(step, c.checkpoints.length - 1)]
  const picked = picks[step] ?? null
  const done = step >= c.checkpoints.length
  const score = picks.filter((p, i) => p !== null && c.checkpoints[i].options[p].correct).length
  const restart = (i = caseIdx) => { setSeed(Math.floor(Math.random() * 2 ** 32)); setCaseIdx(i); setStep(0); setPicks([null, null, null, null]) }
  const choose = (i: number) => { if (picked === null) setPicks(p => p.map((v, k) => (k === step ? i : v))) }

  return (
    <div className="space-y-4">
      <div className={card}>
        {cases.length > 1 && (
          <select aria-label="Select case" value={caseIdx} onChange={e => restart(Number(e.target.value))}
            className="mb-2 rounded bg-slate-100 px-2 py-1 text-sm dark:bg-ink-800 dark:text-slate-100">
            {cases.map((x, i) => <option key={x.id} value={i}>{x.title}</option>)}
          </select>
        )}
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">{c.title}</h3>
        <p className={`mt-2 ${body}`}>{c.vignette}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {c.vitals.map(v => (
            <span key={v.label} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-800 dark:bg-ink-800 dark:text-slate-100">
              <span className="text-slate-500 dark:text-slate-400">{v.label}: </span><strong>{v.value}</strong>
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-1.5" aria-label={`Checkpoint ${Math.min(step + 1, 4)} of 4`}>
          {c.checkpoints.map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded ${i < step || done ? 'bg-teal' : i === step ? 'bg-teal/50' : 'bg-slate-200 dark:bg-ink-700'}`} />
          ))}
        </div>
      </div>

      {c.checkpoints.slice(0, Math.min(step, 4)).map(prev => (
        <div key={prev.stage} className="rounded-md border-l-4 border-slate-300 bg-slate-50 p-3 dark:border-ink-700 dark:bg-ink-800/60">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{prev.stage}: findings</p>
          <p className={body}>{prev.reveal}</p>
        </div>
      ))}

      {!done && (
        <div className={card}>
          <p className="text-xs font-medium text-teal">Checkpoint {step + 1} of 4: {cp.stage}</p>
          <p className={`mt-2 ${body}`}>{cp.reveal}</p>
          <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{cp.prompt}</h4>
          <div className="mt-2 space-y-2" role="group">
            {(orders[Math.min(step, c.checkpoints.length - 1)] ?? []).map((oi, di) => {
              const o = cp.options[oi]
              const show = picked !== null
              const tone = !show ? 'border-slate-200 hover:border-teal dark:border-ink-700'
                : o.correct ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                : oi === picked ? 'border-pulse bg-red-50 dark:bg-red-950/30' : 'border-slate-200 dark:border-ink-700'
              return (
                <button key={oi} onClick={() => choose(oi)} disabled={show} aria-pressed={oi === picked}
                  className={`block w-full rounded-md border p-3 text-left ${tone}`}>
                  <span className="flex items-start gap-2 text-sm text-slate-900 dark:text-slate-100">
                    <span className="font-semibold">{String.fromCharCode(65 + di)}.</span><span>{o.text}</span>
                    {show && (o.correct ? <CheckCircle2 size={16} className="ml-auto shrink-0 text-emerald-500" aria-label="Correct" />
                      : oi === picked ? <XCircle size={16} className="ml-auto shrink-0 text-pulse" aria-label="Your answer, incorrect" /> : null)}
                  </span>
                  {show && <span className={`mt-2 block ${body}`}>{o.feedback}</span>}
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <div className="mt-3 rounded-md bg-slate-100 p-3 dark:bg-ink-800">
              <p className={body}><strong>Clinical reasoning:</strong> {cp.teaching}</p>
              <button onClick={() => setStep(s => s + 1)} className="mt-3 rounded-md bg-teal px-4 py-1.5 text-sm font-semibold text-ink-950">
                {step === 3 ? 'View reasoning debrief' : 'Next checkpoint'}
              </button>
            </div>
          )}
        </div>
      )}

      {done && (
        <div className={`${card} border-t-4 border-t-teal`}>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Reasoning debrief</h3>
          <p className={`mt-1 ${body}`}><strong>Diagnosis:</strong> {c.debrief.diagnosis}</p>
          <p className={`mt-1 ${body}`}><strong>Differential in play:</strong> {c.targetDifferential}</p>
          <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">Score: {score} of 4 decisions correct</p>
          <ul className="mt-1 space-y-1">
            {c.checkpoints.map((k, i) => {
              const ok = picks[i] !== null && k.options[picks[i] as number].correct
              return <li key={k.stage} className={`flex items-center gap-2 ${body}`}>
                {ok ? <CheckCircle2 size={14} className="text-emerald-500" /> : <XCircle size={14} className="text-pulse" />}{k.stage}</li>
            })}
          </ul>
          <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Diagnostic pivot points</h4>
          <ul className="list-disc space-y-1 pl-5">{c.debrief.pivots.map(x => <li key={x} className={body}>{x}</li>)}</ul>
          <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Mimics excluded</h4>
          <ul className="list-disc space-y-1 pl-5">{c.debrief.mimicsExcluded.map(x => <li key={x} className={body}>{x}</li>)}</ul>
          <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Take-home points</h4>
          <ul className="list-disc space-y-1 pl-5">{c.debrief.takeaways.map(x => <li key={x} className={body}>{x}</li>)}</ul>
          <button onClick={() => restart()} className="mt-4 flex items-center gap-1.5 rounded-md bg-slate-200 px-3 py-1.5 text-sm font-medium text-slate-800 dark:bg-ink-700 dark:text-slate-100">
            <RotateCcw size={14} /> Restart case
          </button>
        </div>
      )}
    </div>
  )
}
