import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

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
