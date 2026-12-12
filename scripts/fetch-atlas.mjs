// Downloads the NIH Human Reference Atlas (Visible Human Male) .glb files listed in src/scene/atlasSources.json
// into public/models/<slug>.glb. Runs automatically before `npm run build` (prebuild). Never fails the build:
// anything that cannot be fetched is simply loaded from cdn.humanatlas.io by the browser at runtime.
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public', 'models')

/** Finds every .glb reference anywhere inside a digital-object JSON / JSON-LD document. */
export function urlsFromGraph(doc, base) {
  const found = []
  const walk = v => {
    if (typeof v === 'string') {
      if (/\.glb(\?.*)?$/i.test(v)) found.push(/^https?:/i.test(v) ? v : new URL(v.replace(/^\.?\//, ''), v.includes('/') ? base + '/' : base + '/assets/').href)
    } else if (Array.isArray(v)) v.forEach(walk)
    else if (v && typeof v === 'object') Object.values(v).forEach(walk)
  }
  walk(doc)
  return found
}
export function guessUrls(slug, base) {
  const core = slug.replace(/-male(-left|-right)?$/, ''), side = (slug.match(/(left|right)$/) || [])[1]
  const g = [`${base}/assets/3d-vh-m-${core}.glb`]
  if (side) g.push(`${base}/assets/3d-vh-m-${core}-${side[0]}.glb`, `${base}/assets/3d-vh-m-${side}-${core}.glb`, `${base}/assets/3d-vh-m-${core}-${side}.glb`)
  return g
}
async function getJson(url, headers = {}) {
  const r = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(15000) })
  if (!r.ok) throw new Error(String(r.status))
  return r.json()
}
export async function resolve(cfg, src) {
  const base = `${cfg.cdnBase}/${src.slug}/${src.version}`
  const found = []
  const tries = [
    () => getJson(`${cfg.purlBase}/${src.slug}/${src.version}`, { Accept: 'application/ld+json' }),
    () => getJson(`${base}/graph.json`),
    () => getJson(`${base}/graph.jsonld`)
  ]
  for (const t of tries) { try { found.push(...urlsFromGraph(await t(), base)) } catch { /* try next */ } }
  return [...new Set([...found, ...guessUrls(src.slug, base)])]
}
async function exists(p) { try { return (await stat(p)).size > 0 } catch { return false } }
async function download(url, dest) {
  const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(180000) })
  if (!r.ok) throw new Error(String(r.status))
  const buf = Buffer.from(await r.arrayBuffer())
  if (buf.subarray(0, 4).toString('latin1') !== 'glTF') throw new Error('not a binary glTF')
  await writeFile(dest, buf)
  return buf.length
}

async function main() {
  const cfg = JSON.parse(await readFile(path.join(root, 'src/scene/atlasSources.json'), 'utf8'))
  await mkdir(outDir, { recursive: true })
  const srcs = [...new Map(cfg.pieces.flatMap(p => p.sources).map(s => [s.slug, s])).values()]
  console.log(`[atlas] ${cfg.release}: ${srcs.length} reference organs`)
  let ok = 0
  for (const s of srcs) {
    const dest = path.join(outDir, `${s.slug}.glb`)
    if (await exists(dest)) { console.log(`[atlas] have ${s.slug}`); ok++; continue }
    let done = false
    try {
      for (const u of await resolve(cfg, s)) {
        try { const n = await download(u, dest); console.log(`[atlas] saved ${s.slug} (${(n / 1048576).toFixed(1)} MB) from ${u}`); done = true; ok++; break } catch { /* next candidate */ }
      }
    } catch { /* offline */ }
    if (!done) console.log(`[atlas] could not fetch ${s.slug}; the browser will stream it from the CDN at runtime`)
  }
  console.log(`[atlas] ${ok}/${srcs.length} bundled locally`)
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(e => console.log('[atlas] skipped:', e.message)).finally(() => process.exit(0))
