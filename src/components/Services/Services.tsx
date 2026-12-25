import { useState } from 'react'
import { Section, Tabs } from '@/components/common'
import { serviceGroups } from '@/data/services'
import { ServiceCard } from './ServiceCard'
import styles from './Services.module.css'

const labels = serviceGroups.map(({ label }) => label)

export function Services() {
  const [tab, setTab] = useState(0)

  return (
    <Section id="services" title="What I can do for you" titleGap={24}>
      <Tabs labels={labels} active={tab} onSelect={setTab} />
      <div className={styles.grid}>
        {serviceGroups[tab].services.map((service) => <ServiceCard key={service.title} service={service} />)}
      </div>
    </Section>
  )
}
