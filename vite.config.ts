import { existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { runnerImport, type HtmlTagDescriptor, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { themeCss } from './src/features/microsite/theme.ts'
import type { SiteConfig } from './src/features/microsite/types'

const sitesDir = resolve(import.meta.dirname, 'sites')

// Every folder in /sites with an index.html becomes a page.
const pages = readdirSync(sitesDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(resolve(sitesDir, d.name, 'index.html')))
  .map((d) => d.name)

/** Fills each page's <head> from its site.ts, so a site has one source of truth. */
function siteHead(): Plugin {
  return {
    name: 'site-head',
    async transformIndexHtml(_html, ctx) {
      const file = resolve(dirname(ctx.filename), 'site.ts')
      if (!existsSync(file)) return
      const { module } = await runnerImport<{ site: SiteConfig }>(file)
      const { meta, theme } = module.site
      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: meta.title },
        { tag: 'meta', attrs: { name: 'description', content: meta.description } },
        { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
        { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
        { tag: 'meta', attrs: { name: 'theme-color', content: theme.tones.hero.bg } },
        { tag: 'style', children: themeCss(theme) },
      ]
      return tags.map((tag) => ({ ...tag, injectTo: 'head' as const }))
    },
  }
}

export default defineConfig({
  root: 'sites',
  base: './',
  publicDir: '../public',
  plugins: [react(), tailwindcss(), siteHead()],
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: [resolve(sitesDir, 'index.html'), ...pages.map((p) => resolve(sitesDir, p, 'index.html'))],
    },
  },
  test: { root: '.', include: ['src/**/*.test.ts'] },
})
