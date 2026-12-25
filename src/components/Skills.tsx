import { useState } from 'react'
import { skillGroups } from '../data/skills'
import { Section } from './Section'
import styles from './Skills.module.css'

export function Skills() {
  const [tab, setTab] = useState(0)

  return (
    <Section id="skills" title="Skills" titleGap={24}>
      <div className={styles.tabs}>
        {skillGroups.map(({ label }, i) => (
          <button key={label} type="button" className={styles.tab} aria-pressed={tab === i} onClick={() => setTab(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className={`card ${styles.list}`}>
        {skillGroups[tab].skills.map((skill) => (
          <span key={`${tab}-${skill}`} className={`rise ${styles.chip}`}>{skill}</span>
        ))}
      </div>
    </Section>
  )
}
