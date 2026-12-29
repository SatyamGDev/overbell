// npm run new-site dental  ->  sites/dental, copied from the pizzeria and ready to edit.
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const [slug, from = 'pizzeria'] = process.argv.slice(2)
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run new-site <name-in-lowercase> [pizzeria|dealership]')
  process.exit(1)
}
if (existsSync(`sites/${slug}`)) {
  console.error(`sites/${slug} already exists.`)
  process.exit(1)
}
cpSync(`sites/${from}`, `sites/${slug}`, { recursive: true })
const file = `sites/${slug}/site.ts`
writeFileSync(file, readFileSync(file, 'utf8').replace(`slug: '${from}'`, `slug: '${slug}'`))
console.log(`Created sites/${slug}. Edit ${file}, then open http://localhost:5173/${slug}/`)
