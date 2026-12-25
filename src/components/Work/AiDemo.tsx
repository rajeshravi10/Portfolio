import { Button } from '@/components/common'
import type { StreamDemo } from '@/hooks/useStreamDemo'
import styles from './AiDemo.module.css'

export function AiDemo({ demo: { runId, lines, progress, run } }: { demo: StreamDemo }) {
  const label = runId === 0 ? 'Process with AI' : progress < 100 ? 'Processing…' : 'Run again'

  return (
    <div className={styles.demo}>
      <p className={styles.title}>Try the streaming AI pattern</p>
      <p className={styles.note}>A simulated demo with sample data. No real AI or project data is used.</p>
      <Button variant="primary" className={styles.run} onClick={run}>{label}</Button>
      <div
        className={styles.meter}
        role="progressbar"
        aria-label="Demo progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div className={styles.fill} style={{ width: `${progress}%` }} />
      </div>
      <div className={styles.output} aria-live="polite">
        {lines.map((line, i) => <p key={`${runId}-${i}`} className="rise">{line}</p>)}
      </div>
    </div>
  )
}
