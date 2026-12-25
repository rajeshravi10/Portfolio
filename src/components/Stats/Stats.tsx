import { GradientText, Reveal } from '@/components/common'
import { stats } from '@/data/profile'
import { classNames } from '@/utils/classNames'
import styles from './Stats.module.css'

export function Stats() {
  return (
    <Reveal className={classNames('wrap', styles.stats)}>
      {stats.map(({ value, label }) => (
        <div key={value}>
          <GradientText as="h2" className={styles.value}>{value}</GradientText>
          <p>{label}</p>
        </div>
      ))}
    </Reveal>
  )
}
