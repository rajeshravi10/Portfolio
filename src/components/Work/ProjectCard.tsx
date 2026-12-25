import { useId, type ReactNode } from 'react'
import { Card } from '@/components/common'
import type { Project } from '@/data/projects'
import { classNames } from '@/utils/classNames'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  isOpen: boolean
  onToggle: () => void
  /** Extra content shown below the project details */
  children?: ReactNode
}

export function ProjectCard({ project, isOpen, onToggle, children }: ProjectCardProps) {
  const { name, kind, points, stack } = project
  const panelId = useId()

  return (
    <Card>
      <h3 className={styles.heading}>
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-controls={isOpen ? panelId : undefined}
          onClick={onToggle}
        >
          <span className={styles.label}>
            <span className={styles.name}>{name}</span>
            <span className={styles.kind}>{kind}</span>
          </span>
          <span className={styles.sign} aria-hidden="true">{isOpen ? '−' : '+'}</span>
        </button>
      </h3>
      {isOpen && (
        <div id={panelId} className={classNames('rise', styles.panel)}>
          <ul className={styles.points}>
            {points.map((point) => <li key={point}>· {point}</li>)}
          </ul>
          <p className={styles.stack}>{stack}</p>
          {children}
        </div>
      )}
    </Card>
  )
}
