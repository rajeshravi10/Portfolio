import { education, jobs } from '../data/experience'
import styles from './Experience.module.css'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience" titleGap={32}>
      <div className={styles.list}>
        {jobs.map(({ period, title, text }) => (
          <div key={period} className="card">
            <p className={styles.period}>{period}</p>
            <h3>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        ))}
        <p className={styles.text}>{education}</p>
      </div>
    </Section>
  )
}
