import { Card } from '@/components/common'
import type { Job } from '@/data/experience'
import styles from './JobCard.module.css'

export function JobCard({ job: { period, title, text } }: { job: Job }) {
  return (
    <Card>
      <p className={styles.period}>{period}</p>
      <h3>{title}</h3>
      <p className={styles.text}>{text}</p>
    </Card>
  )
}
