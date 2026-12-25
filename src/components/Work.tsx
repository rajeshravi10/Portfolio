import { useState } from 'react'
import { projects } from '../data/projects'
import { useStreamDemo } from '../hooks/useStreamDemo'
import { AiDemo } from './AiDemo'
import { Section } from './Section'
import styles from './Work.module.css'

export function Work() {
  const [open, setOpen] = useState(0)
  // Kept here, not in AiDemo, so the demo keeps its progress when its project is closed and reopened.
  const demo = useStreamDemo()

  return (
    <Section id="work" title="Selected work" titleGap={8}>
      <p className={styles.hint}>Select a project to see what I did.</p>
      <div className={styles.list}>
        {projects.map(({ name, kind, points, stack, hasDemo }, i) => {
          const isOpen = open === i
          const panelId = `project-${i}`
          return (
            <div key={name} className="card">
              <h3 className={styles.heading}>
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className={styles.label}>
                    <span className={styles.name}>{name}</span>
                    <span className={styles.kind}>{kind}</span>
                  </span>
                  <span className={styles.sign} aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
              </h3>
              {isOpen && (
                <div id={panelId} className={`rise ${styles.panel}`}>
                  <ul className={styles.points}>
                    {points.map((point) => <li key={point}>· {point}</li>)}
                  </ul>
                  <p className={styles.stack}>{stack}</p>
                  {hasDemo && <AiDemo demo={demo} />}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
