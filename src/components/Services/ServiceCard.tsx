import { Card } from '@/components/common'
import type { Service } from '@/data/services'
import styles from './ServiceCard.module.css'

export function ServiceCard({ service: { title, text, image, alt } }: { service: Service }) {
  return (
    <Card>
      <img className={styles.cover} src={image} alt={alt} width={800} height={600} loading="lazy" decoding="async" />
      <h3>{title}</h3>
      <p className={styles.text}>{text}</p>
    </Card>
  )
}
