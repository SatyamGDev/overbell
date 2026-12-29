# Overbell

A made-up phone system for small businesses: two marketing microsites, and the console a team would use after buying it. One Next.js codebase, no backend yet.

| Page | What to try |
|---|---|
| `/` | Ring the 3D bell |
| `/pizzeria` | Replay a ten-minute Friday rush and see who gets through |
| `/dealership` | Send a caller to the right desk, then make it harder |
| `/console` | Clear the follow-up queue with `J`, `E` and `A`. Then set **Simulate network** to Failing and do it again |

Overbell is a concept. There are no real customers, all call data is invented, and the demo form sends nothing.

## Run it

Needs Node 22.

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run build      # type-checks and builds
npm start          # serves the build
```

## Structure

```
src/app/               routes. Each has its own root layout, and microsites have a site.ts
src/shared/            fonts, error boundary, footer note
src/features/
  microsite/           the SiteConfig type, theming, shared page sections
  bell/                the 3D bell: geometry, motion, WebGL scene
  rush-demo/           call simulation and its UI
  route-demo/          call routing and its UI
  calculator/          lost-revenue maths and its UI
  booking/             demo form: validation, service, form states
  console/
    model/             types, filters, URL format. Plain functions
    state/             reducer for loading and optimistic changes
    services/          the CallsService interface, and a mock of it
    hooks/             connects the above to React
    components/        what you see
```

Rules live in plain functions with tests beside them. Components stay thin.

## Decisions

**Optimistic changes sit on top of server data, not in it.** The reducer keeps confirmed calls and a list of pending changes, and the screen shows one applied to the other. Rolling back means dropping a pending change, so when two edits overlap and one fails, the other survives. Edits to the same call are sent one at a time, so they can't arrive out of order. See `console/state/callsReducer.ts`.

**The console only knows an interface.** `CallsService` has three methods: list, update and subscribe. Connecting a real API means writing those three and changing one line in `ConsoleApp.tsx`. The first list comes from `getCalls.ts`, on the server.

**The URL holds the filters and the open call.** Links can be shared, and Back works. Values from the URL are checked before use.

**New calls wait behind a button.** Adding them straight to the list would move rows under someone's cursor.

**A microsite is data.** `site.ts` holds copy, colors, type and demo settings, and TypeScript stops a half-finished one from building. Components never name a site.

**Two visual languages, on purpose.** A marketing page has seconds to be remembered, so each has its own look. The console is used all day, so it stays quiet.

**The 3D bell has no 3D library.** It's one object, so about 3 KB of WebGL does the job where three.js would add well over 100 KB. The page first shows a picture of the opening frame (`public/bell.webp`), then swaps in the live scene. Starting WebGL cost 18 Lighthouse points on a simulated slow phone, so touch screens wait for the first touch or scroll. The scene draws only while something moves. With reduced motion, or without WebGL, the picture stays. With more models or imported ones, I'd switch to three.js.

**Marketing pages are static, and the console is rendered per request.** The microsites are the same for everyone, so they're built once and served from a CDN. The console depends on the URL and its data, so a shared link arrives with its filters applied and its call open.

**Each section has its own root layout.** The microsites and the console have different global styles and fonts, and no page should download another's. The cost is a full page load when moving between sections, which rarely happens.

**Only interactive parts ship JavaScript.** Features, branches, questions and page structure are server components. The demos, calculator, booking form and console run in the browser.

## Moving from Vite to Next.js

This started as a Vite app with a custom prerender script. The first commit has that version.

| | Vite | Next.js |
|---|---|---|
| Console's first response | A loading skeleton | The real list, filtered |
| Worst layout shift | 0.059 | 0 |
| Prerendering, page metadata, font loading | Custom code | Built in |
| First text on a simulated slow phone | 1.8–2.0 s | 0.9 s |
| Largest element on the same phone | 1.7–2.1 s | 2.2–2.6 s |
| Lighthouse mobile performance, lowest page | 97 | 97 |

The move wasn't free. Next.js sends more JavaScript than plain React did, and the largest element settles about half a second later on a slow phone. For static pages alone I'd have stayed on Vite. The console and its coming backend are what justify the change.

Two things that weren't obvious:

- **The console reads the URL itself** instead of using `useSearchParams`. Next updates that hook in a transition, a moment after the URL changes, and a search box fed by it could drop letters.
- **Fonts leaked between pages.** The bundler merges small stylesheets to save requests, and Next preloads every font in a stylesheet a page loads. The console was downloading 55 KB of fonts it never used. `next.config.ts` now keeps stylesheets apart, and the 404 page, which Next attaches to every route, uses system fonts.

## Trade-offs

- **No state or data library.** One screen and one resource don't need it, and the optimistic logic is worth seeing. With more resources, caching between screens or background refetching, I'd move to TanStack Query.
- **The list isn't virtualized.** That's fine for a day of calls. Past a few hundred rows it would need it.
- **The console's clock is fixed** at Monday, 11:42 am, so the data makes sense whenever it's opened. Changes last until the page is reloaded.
- **There's no `loading.tsx` yet.** The data is ready at once. When it comes from a database, streaming a skeleton first will make sense.
- **The 404 page uses an experimental Next.js flag,** `globalNotFound`. It's the supported way to have one with several root layouts.
- **Tests cover the logic, not the components.** Browser tests of the main console flow would be the next thing to add.

## Quality

Lighthouse 12.8 on the production build, served locally with `npm start`. Lowest score across all four pages:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 97 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Add an industry

```bash
npm run new-site dental
```

This copies the pizzeria into `src/app/dental`. Edit `site.ts`, and change the fonts in `layout.tsx`. The folder is the route, so there is nothing to register.

## Put it live

Import the repository on Vercel. It needs no settings. Your name and link go in `src/shared/author.ts`.
