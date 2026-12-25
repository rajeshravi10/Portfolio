import { services } from '../data/services'
import { Section } from './Section'
import styles from './Services.module.css'

export function Services() {
  return (
    <Section id="services" title="What I can do for you" titleGap={32}>
      <div className={styles.grid}>
        {services.map(({ title, text }) => (
          <div key={title} className="card">
            <h3>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
