import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface RevealProps {
  id?: string
  className?: string
  children: ReactNode
}

/** A section that fades and rises in once, the first time it is seen. */
export function Reveal({ id, className, children }: RevealProps) {
  const reduceMotion = useReducedMotion()
  if (reduceMotion) return <section id={id} className={className}>{children}</section>

  return (
    <m.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </m.section>
  )
}

interface SectionProps {
  id: string
  title: string
  /** Space below the title, in px */
  titleGap: number
  children: ReactNode
}

export function Section({ id, title, titleGap, children }: SectionProps) {
  return (
    <Reveal id={id} className={`wrap ${styles.section}`}>
      <div className="line" />
      <h2 className={styles.title} style={{ marginBottom: titleGap }}>{title}</h2>
      {children}
    </Reveal>
  )
}
