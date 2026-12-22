import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TPL_ROOT = 'D:\\Claude data\\business\\Website\\web_templates_kb\\templates'
const VI_ROOT = path.join(__dirname, 'top20_vi')
const DIST_ROOT = path.join(__dirname, 'dist')
const DEMOS_OUT = path.join(DIST_ROOT, 'demos')
const BRAND_MAP_PATH = path.join(__dirname, 'brand_map_vi_en.json')

const brandData = JSON.parse(fs.readFileSync(BRAND_MAP_PATH, 'utf-8'))
const allEntries = brandData.templates

// Optional CLI filter: node build_all_demos.mjs [slug1 slug2 ...]
const cliArgs = process.argv.slice(2).filter(a => !a.startsWith('--'))
const targets = cliArgs.length
  ? allEntries.filter(e => cliArgs.includes(e.id))
  : allEntries

function makeShowcasePlugin(slug, meta) {
  const basePath = `/demos/${slug}/`
  const apiShim = `<script>
(function(){
  const _origFetch = window.fetch.bind(window);
  window.fetch = async function(input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    if (/^\\/api\\//i.test(url) || (url.startsWith(location.origin + '/api/'))) {
      const ref = 'BD-' + String(Math.floor(100000 + Math.random() * 900000));
      const body = {
        ok: true,
        status: 'confirmed',
        reference: ref,
        ref: ref,
        id: ref,
        message: 'Demo mode: submission recorded (' + ref + ').',
        data: { id: ref, reference: ref, status: 'confirmed' },
        items: [],
        results: []
      };
      return new Response(JSON.stringify(body), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    return _origFetch(input, init);
  };
})();
</script>`

  const backBar = `<div id="__bd_bar" style="position:fixed;left:12px;bottom:12px;z-index:2147483640;display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border-radius:999px;background:rgba(10,7,16,.86);backdrop-filter:blur(12px);border:1px solid rgba(34,211,238,.45);color:#f6f2fa;font:600 12px/1.2 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)">
  <a href="/" style="color:#22d3ee;text-decoration:none;font-weight:800">← Kho mẫu</a>
  <span style="opacity:.45">·</span>
  <span style="max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${meta.vi_brand.replace(/</g, '&lt;')}</span>
  <button type="button" onclick="this.parentElement.remove()" aria-label="Hide" style="background:none;border:0;color:#a99fb6;cursor:pointer;font-size:14px;padding:0 2px">×</button>
</div>`

  return {
    name: 'bos-showcase-transform',
    enforce: 'pre',
    transform(code, id) {
      if (id.includes('node_modules')) return null
      let out = code
      let changed = false

      // 1. Switch BrowserRouter -> HashRouter so sub-routes work cleanly on Cloudflare Pages without 94 _redirects rules
      if (out.includes('BrowserRouter')) {
        out = out.replace(/\bBrowserRouter\b/g, 'HashRouter')
        changed = true
      }

      // 2. Rewrite root-absolute /images/... & /fonts/... & /audio/... paths to /demos/<slug>/...
      const reAssets = /(['"`])\/(images|fonts|audio|videos|models|textures|media)\//g
      if (reAssets.test(out)) {
        out = out.replace(reAssets, `$1${basePath}$2/`)
        changed = true
      }
      const reCssUrl = /url\(\s*(['"]?)\/(images|fonts|audio|videos|media)\//g
      if (reCssUrl.test(out)) {
        out = out.replace(reCssUrl, `url($1${basePath}$2/`)
        changed = true
      }

      return changed ? { code: out, map: null } : null
    },
    transformIndexHtml(html) {
      let out = html
      out = out.replace(/href="\/favicon/g, `href="${basePath}favicon`)
      out = out.replace(/(src|href)="\/(images|fonts|media)\//g, `$1="${basePath}$2/`)
      out = out.replace('</head>', `${apiShim}\n</head>`)
      out = out.replace('</body>', `${backBar}\n</body>`)
      return out
    },
  }
}

async function buildOne(entry) {
  const slug = entry.id
  const viDir = path.join(VI_ROOT, slug)
  const useVi = fs.existsSync(path.join(viDir, 'index.html'))
  const srcDir = useVi ? viDir : path.join(TPL_ROOT, slug)
  const outDir = path.join(DEMOS_OUT, slug)
  const indexHtml = path.join(srcDir, 'index.html')
  if (!fs.existsSync(indexHtml)) {
    return { id: slug, ok: false, reason: 'no index.html' }
  }

  // Detect if template uses Tailwind v4 (CSS has @import "tailwindcss" or package.json has tailwindcss)
  const pkgPath = path.join(srcDir, 'package.json')
  const pkgTxt = fs.existsSync(pkgPath) ? fs.readFileSync(pkgPath, 'utf-8') : ''
  const useTw = pkgTxt.includes('tailwindcss')
  const useReact = pkgTxt.includes('"react"')

  const plugins = []
  if (useReact) plugins.push(react())
  if (useTw) plugins.push(tailwindcss())
  plugins.push(makeShowcasePlugin(slug, entry))

  const t0 = Date.now()
  try {
    await build({
      root: srcDir,
      base: `/demos/${slug}/`,
      configFile: false,
      logLevel: 'silent',
      plugins,
      resolve: {
        // Point all bare module imports to our single shared node_modules!
        dedupe: ['react', 'react-dom', 'react-router', 'motion', 'lucide-react'],
      },
      build: {
        outDir,
        emptyOutDir: true,
        sourcemap: false,
        chunkSizeWarningLimit: 2000,
      },
    })

    // Pick a crisp thumbnail image from public/images (or public/images/photos) if available
    const imgDir = path.join(outDir, 'images')
    let thumb = null
    if (fs.existsSync(imgDir)) {
      const scanDirs = [
        { dir: imgDir, prefix: `/demos/${slug}/images/` },
        { dir: path.join(imgDir, 'photos'), prefix: `/demos/${slug}/images/photos/` },
      ].filter(d => fs.existsSync(d.dir))
      const imgs = []
      for (const sd of scanDirs) {
        for (const f of fs.readdirSync(sd.dir)) {
          const full = path.join(sd.dir, f)
          if (!fs.statSync(full).isFile()) continue
          if (!/\.(webp|jpg|jpeg|png)$/i.test(f) || /favicon|icon|logo|front/i.test(f)) continue
          imgs.push({ f, url: sd.prefix + f, sz: fs.statSync(full).size })
        }
      }
      imgs.sort((a, b) => {
        const exactA = /^hero\.(webp|jpg|jpeg|png)$/i.test(a.f) ? 2 : (/hero|cover|banner|main|home|board|stack/i.test(a.f) ? 1 : 0)
        const exactB = /^hero\.(webp|jpg|jpeg|png)$/i.test(b.f) ? 2 : (/hero|cover|banner|main|home|board|stack/i.test(b.f) ? 1 : 0)
        if (exactA !== exactB) return exactB - exactA
        return b.sz - a.sz
      })
      if (imgs.length) thumb = imgs[0].url
    }

    // Count output files & bytes
    let fCount = 0
    let bytes = 0
    const walk = dir => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name)
        if (e.isDirectory()) walk(full)
        else {
          fCount++
          bytes += fs.statSync(full).size
        }
      }
    }
    walk(outDir)

    return {
      id: slug,
      ok: true,
      ms: Date.now() - t0,
      files: fCount,
      kb: Math.round(bytes / 1024),
      thumb,
    }
  } catch (err) {
    return {
      id: slug,
      ok: false,
      ms: Date.now() - t0,
      reason: String(err && err.message ? err.message : err).slice(0, 220),
    }
  }
}

async function main() {
  const sharedNM = path.join(__dirname, 'node_modules')
  const kbParent = path.dirname(TPL_ROOT)
  const kbNM = path.join(kbParent, 'node_modules')
  let createdJunction = false
  if (process.platform === 'win32' && fs.existsSync(kbParent) && !fs.existsSync(kbNM)) {
    fs.symlinkSync(sharedNM, kbNM, 'junction')
    createdJunction = true
  }

  fs.mkdirSync(DEMOS_OUT, { recursive: true })
  const results = []
  let okCount = 0
  let failCount = 0
  const startAll = Date.now()

  try {
    for (let i = 0; i < targets.length; i++) {
      const entry = targets[i]
      const r = await buildOne(entry)
      results.push(r)
      if (r.ok) {
        okCount++
        console.log(`[${i + 1}/${targets.length}] OK   ${r.id.padEnd(26)} ${String(r.ms).padStart(4)}ms  ${String(r.files).padStart(3)}f  ${String(r.kb).padStart(5)}KB  thumb=${r.thumb || '-'}`)
      } else {
        failCount++
        console.log(`[${i + 1}/${targets.length}] FAIL ${r.id.padEnd(26)} :: ${r.reason}`)
      }
    }
  } finally {
    if (createdJunction) {
      try { fs.unlinkSync(kbNM) } catch {}
    }
  }

  const reportFile = path.join(__dirname, 'build_report.json')
  let mergedResults = results
  if (cliArgs.length && fs.existsSync(reportFile)) {
    try {
      const prev = JSON.parse(fs.readFileSync(reportFile, 'utf-8'))
      const byId = new Map((prev.results || []).map(r => [r.id, r]))
      for (const r of results) byId.set(r.id, r)
      mergedResults = allEntries.map(e => byId.get(e.id)).filter(Boolean)
    } catch {}
  }
  const totalFiles = mergedResults.reduce((s, r) => s + (r.files || 0), 0)
  const totalMb = +(mergedResults.reduce((s, r) => s + (r.kb || 0), 0) / 1024).toFixed(2)
  const summary = {
    built_at: new Date().toISOString(),
    requested: targets.length,
    ok: mergedResults.filter(r => r.ok).length,
    failed: mergedResults.filter(r => !r.ok).length,
    total_files: totalFiles,
    total_mb: totalMb,
    elapsed_sec: +((Date.now() - startAll) / 1000).toFixed(1),
    results: mergedResults,
  }
  fs.writeFileSync(reportFile, JSON.stringify(summary, null, 2) + '\n', 'utf-8')
  console.log('\n=== SUMMARY ===')
  console.log(JSON.stringify({ ok: okCount, failed: failCount, total_files: totalFiles, total_mb: totalMb, elapsed_sec: summary.elapsed_sec }))
}

main()
