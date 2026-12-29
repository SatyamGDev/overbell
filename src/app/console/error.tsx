'use client'

import { Message } from '../../features/console/components/Message'

export default function ConsoleError({ retry }: { retry: () => void }) {
  return <Message urgent title="The console didn’t load" text="This is usually temporary." action={{ label: 'Try again', run: retry }} />
}
