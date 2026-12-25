import { useCallback, useEffect, useRef, useState } from 'react'
import { demoSteps } from '../data/projects'

export interface StreamEvent {
  text: string
  /** 0 to 100 */
  progress: number
}

export type StreamSource = (signal: AbortSignal) => AsyncGenerator<StreamEvent, void, void>

const STEP_MS = 800

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) return resolve()
    const done = () => {
      clearTimeout(timer)
      signal.removeEventListener('abort', done)
      resolve()
    }
    const timer = setTimeout(done, ms)
    signal.addEventListener('abort', done)
  })
}

/** Simulated source. A real SSE reader only needs to match the StreamSource type. */
async function* simulatedStream(signal: AbortSignal): AsyncGenerator<StreamEvent, void, void> {
  for (const [i, text] of demoSteps.entries()) {
    if (i > 0) await wait(STEP_MS, signal)
    if (signal.aborted) return
    yield { text, progress: ((i + 1) / demoSteps.length) * 100 }
  }
}

export interface StreamDemo {
  runId: number
  lines: readonly string[]
  progress: number
  run: () => void
}

export function useStreamDemo(source: StreamSource = simulatedStream): StreamDemo {
  const [state, setState] = useState({ runId: 0, lines: [] as readonly string[], progress: 0 })
  const controller = useRef<AbortController | null>(null)

  useEffect(() => () => controller.current?.abort(), [])

  const run = useCallback(() => {
    controller.current?.abort()
    const current = new AbortController()
    controller.current = current

    const consume = async () => {
      setState((s) => ({ runId: s.runId + 1, lines: [], progress: 0 }))
      for await (const event of source(current.signal)) {
        if (current.signal.aborted) return
        setState((s) => ({ ...s, lines: [...s.lines, event.text], progress: event.progress }))
      }
    }
    void consume()
  }, [source])

  return { ...state, run }
}
