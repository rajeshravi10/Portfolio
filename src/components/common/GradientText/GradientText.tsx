import type { ReactNode } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './GradientText.module.css'

interface GradientTextProps {
  as?: 'span' | 'h2'
  className?: string
  children: ReactNode
}

export function GradientText({ as: Tag = 'span', className, children }: GradientTextProps) {
  return <Tag className={classNames(styles.gradient, className)}>{children}</Tag>
}
