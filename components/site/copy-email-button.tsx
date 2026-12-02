'use client'

import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

type CopyState = 'idle' | 'copied' | 'failed'

const statusMessages: Record<CopyState, string> = {
  idle: '',
  copied: 'Email address copied',
  failed: 'Copy failed. Select the address manually.',
}

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>('idle')

  useEffect(() => {
    if (state === 'idle') return
    const timer = window.setTimeout(() => setState('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [state])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  const isCopied = state === 'copied'

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="group inline-flex items-center gap-4 rounded-full border border-white/15 px-7 py-5 text-left text-soft transition-colors hover:border-lime"
      >
        <span className="font-mono text-base text-silver transition-colors group-hover:text-soft">{email}</span>
        <span className="inline-flex items-center gap-2 font-semibold text-lime">
          {isCopied ? <Check aria-hidden="true" className="size-5" /> : <Copy aria-hidden="true" className="size-5" />}
          {isCopied ? 'Copied' : 'Copy'}
        </span>
      </button>
      <span role="status" className="sr-only">
        {statusMessages[state]}
      </span>
    </div>
  )
}
