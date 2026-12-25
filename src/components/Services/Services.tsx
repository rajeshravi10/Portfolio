import { Section } from '@/components/common'
import { services } from '@/data/services'
import { ServiceCard } from './ServiceCard'
import styles from './Services.module.css'

export function Services() {
  return (
    <Section id="services" title="What I can do for you" titleGap={32}>
      <div className={styles.grid}>
        {services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
    </Section>
  )
}
