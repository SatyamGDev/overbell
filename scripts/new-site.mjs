// npm run new-site dental  ->  src/app/dental, copied from the pizzeria and ready to edit.
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const [slug, from = 'pizzeria'] = process.argv.slice(2)
if (!slug || !/^[a-z0-9-]+$/.test(slug) || !existsSync(`src/app/${from}/site.ts`)) {
  console.error('Usage: npm run new-site <name-in-lowercase> [pizzeria|dealership]')
  process.exit(1)
}
if (existsSync(`src/app/${slug}`)) {
  console.error(`src/app/${slug} already exists.`)
  process.exit(1)
}
cpSync(`src/app/${from}`, `src/app/${slug}`, { recursive: true })
const file = `src/app/${slug}/site.ts`
writeFileSync(file, readFileSync(file, 'utf8').replace(`slug: '${from}'`, `slug: '${slug}'`))
console.log(`Created src/app/${slug}. Edit ${file}, then open http://localhost:3000/${slug}`)
