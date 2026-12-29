import type { Toast } from '../hooks/useToast'

/** The live regions are always on the page, because screen readers skip ones that appear with their text. */
export function ToastArea({ toast, onDismiss }: { toast: Toast | null; onDismiss: () => void }) {
  const message = toast && <ToastMessage toast={toast} onDismiss={onDismiss} />
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex justify-center">
      <div role="status">{toast?.kind === 'done' && message}</div>
      <div role="alert">{toast?.kind === 'problem' && message}</div>
    </div>
  )
}

function ToastMessage({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const { action } = toast
  return (
    <div key={toast.text} className="toast pointer-events-auto flex items-center gap-1 rounded-lg bg-ink py-1 pr-1 pl-4 text-surface shadow-lg">
      <p className="py-1.5">{toast.text}</p>
      {action && <ToastButton label={action.label} onClick={() => { onDismiss(); action.run() }} />}
      <ToastButton label="Dismiss" onClick={onDismiss} />
    </div>
  )
}

function ToastButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="min-h-11 rounded-md px-3 font-semibold underline-offset-4 hover:underline focus-visible:-outline-offset-2 focus-visible:outline-surface lg:min-h-9">
      {label}
    </button>
  )
}
