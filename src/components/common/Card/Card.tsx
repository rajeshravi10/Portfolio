import type { ReactNode } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './Card.module.css'

interface CardProps {
  className?: string
  children: ReactNode
}

export function Card({ className, children }: CardProps) {
  return <div className={classNames(styles.card, className)}>{children}</div>
}
