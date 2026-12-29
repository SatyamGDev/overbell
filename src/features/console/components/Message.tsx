type Props = { title: string; text: string; action?: { label: string; run: () => void }; urgent?: boolean }

/** Empty and error states: what happened, and the way out of it. */
export function Message({ title, text, action, urgent = false }: Props) {
  return (
    <div role={urgent ? 'alert' : undefined} className="mx-auto max-w-sm px-4 py-16 text-center">
      <h2 className="text-lg">{title}</h2>
      <p className="mt-1 text-pretty text-muted">{text}</p>
      {action && <button type="button" className="btn mt-4" onClick={action.run}>{action.label}</button>}
    </div>
  )
}
