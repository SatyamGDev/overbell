// Writes each page's HTML into dist, so text shows before any JavaScript runs.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { renderSite, renderOverview, renderConsole } = await vite.ssrLoadModule('/../src/app/render.tsx')

const fill = (file, html) => {
  const page = readFileSync(file, 'utf8')
  if (!page.includes('<!--app-->')) throw new Error(`${file} has no <!--app--> marker`)
  writeFileSync(file, page.replace('<!--app-->', () => html))
  console.log('prerendered', file)
}

fill('dist/index.html', renderOverview())
fill('dist/console/index.html', renderConsole())
for (const slug of readdirSync('sites').filter((s) => existsSync(`sites/${s}/site.ts`))) {
  const { site } = await vite.ssrLoadModule(`/${slug}/site.ts`)
  fill(`dist/${slug}/index.html`, renderSite(site))
}
await vite.close()
