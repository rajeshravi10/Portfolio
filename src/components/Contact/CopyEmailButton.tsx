import { useState } from 'react'
import { Button } from '@/components/common'

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard blocked or unavailable: the address is still shown on the page.
    }
  }

  return <Button variant="outline" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email'}</Button>
}
