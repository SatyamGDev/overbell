# Overbell

A made-up phone system for small businesses: two marketing microsites, and the console a team would use after buying it. One React codebase, no backend.

| Page | What to try |
|---|---|
| `/` | Ring the 3D bell |
| `/pizzeria/` | Replay a ten-minute Friday rush and see who gets through |
| `/dealership/` | Send a caller to the right desk, then make it harder |
| `/console/` | Clear the follow-up queue with `J`, `E` and `A`. Then set **Simulate network** to Failing and do it again |

Overbell is a concept. There are no real customers, all call data is invented, and the demo form sends nothing.

## Run it

Needs Node 22.

```bash
npm install
npm run dev        # http://localhost:5173
npm test
npm run build      # type-checks, then writes dist/
npm run preview    # serves dist/ as it will be live
```

## Structure

```
sites/<name>/          one folder per page: HTML, entry point, and site.ts for microsites
src/app/               mounting, prerendering, error boundary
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

**The console only knows an interface.** `CallsService` has three methods: list, update and subscribe. Connecting a real API means writing those three and changing one line in `ConsoleApp.tsx`.

**The URL holds the filters and the open call.** Links can be shared, and Back works. Values from the URL are checked before use.

**New calls wait behind a button.** Adding them straight to the list would move rows under someone's cursor.

**A microsite is data.** `site.ts` holds copy, colors, type and demo settings, and TypeScript stops a half-finished one from building. Components never name a site.

**Two visual languages, on purpose.** A marketing page has seconds to be remembered, so each has its own look. The console is used all day, so it stays quiet.

**The 3D bell has no 3D library.** It's one object, so about 3 KB of WebGL does the job where three.js would add well over 100 KB. The page first shows a picture of the opening frame (`public/bell.webp`), then swaps in the live scene. Starting WebGL cost 18 Lighthouse points on a simulated slow phone, so touch screens wait for the first touch or scroll. The scene draws only while something moves. With reduced motion, or without WebGL, the picture stays. With more models or imported ones, I'd switch to three.js.

**Every page is prerendered.** Text shows before any JavaScript runs. The console prerenders its loading state.

## Trade-offs

- **No state or data library.** One screen and one resource don't need it, and the optimistic logic is worth seeing. With more resources, caching between screens or background refetching, I'd move to TanStack Query.
- **No router.** Pages are separate HTML files, and the console's state fits in the query string.
- **The list isn't virtualized.** That's fine for a day of calls. Past a few hundred rows it would need it.
- **The console's clock is fixed** at Monday, 11:42 am, so the data makes sense whenever it's opened. Changes last until the page is reloaded.
- **React is most of the JavaScript** at about 69 KB gzipped. For a marketing page with no demo, I'd ship less.
- **Tests cover the logic, not the components.** Browser tests of the main console flow would be the next thing to add.

## Quality

Lighthouse 12.8 on the production build, served locally with gzip. Lowest score across all four pages:

| | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Mobile | 97 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

## Add an industry

```bash
npm run new-site dental
```

This copies the pizzeria into `sites/dental`. Edit `site.ts`, and change the font imports in `main.tsx`. The build finds the new folder by itself.

## Put it live

On Cloudflare Pages, connect the repository, set the build command to `npm run build` and the output folder to `dist`. Your name and link go in `src/app/author.ts`.
