import type { ReactNode } from 'react'
import { classNames } from '@/utils/classNames'
import { Reveal } from '../Reveal/Reveal'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  /** Space below the title, in px */
  titleGap: number
  children: ReactNode
}

/** Standard page section: accent line, title, then content. */
export function Section({ id, title, titleGap, children }: SectionProps) {
  return (
    <Reveal id={id} className={classNames('wrap', styles.section)}>
      <div className={styles.line} />
      <h2 className={styles.title} style={{ marginBottom: titleGap }}>{title}</h2>
      {children}
    </Reveal>
  )
}
