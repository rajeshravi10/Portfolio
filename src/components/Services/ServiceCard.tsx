import { Card } from '@/components/common'
import type { Service } from '@/data/services'
import styles from './ServiceCard.module.css'

export function ServiceCard({ service: { title, text } }: { service: Service }) {
  return (
    <Card>
      <h3>{title}</h3>
      <p className={styles.text}>{text}</p>
    </Card>
  )
}
