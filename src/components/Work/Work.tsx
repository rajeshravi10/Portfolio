import { useState } from 'react'
import { Section } from '@/components/common'
import { projects } from '@/data/projects'
import { useStreamDemo } from '@/hooks/useStreamDemo'
import { AiDemo } from './AiDemo'
import { ProjectCard } from './ProjectCard'
import styles from './Work.module.css'

export function Work() {
  const [open, setOpen] = useState(0)
  // Kept here, not in AiDemo, so the demo keeps its progress when its project is closed and reopened.
  const demo = useStreamDemo()

  return (
    <Section id="work" title="Selected work" titleGap={8}>
      <p className={styles.hint}>Select a project to see what I did.</p>
      <div className={styles.list}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
          >
            {project.hasDemo && <AiDemo demo={demo} />}
          </ProjectCard>
        ))}
      </div>
    </Section>
  )
}
