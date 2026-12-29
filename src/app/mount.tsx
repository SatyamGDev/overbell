import type { ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { AppRoot } from './AppRoot'

export function mount(node: ReactNode) {
  const root = document.getElementById('root')
  if (!root) throw new Error('The page has no #root element')
  const app = <AppRoot>{node}</AppRoot>
  // Built pages arrive with their HTML already in place. The dev server starts empty.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
