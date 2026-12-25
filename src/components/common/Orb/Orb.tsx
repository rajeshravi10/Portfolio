import { classNames } from '@/utils/classNames'
import styles from './Orb.module.css'

/** Decorative drifting glow. Size, colour and position come from className. */
export function Orb({ className }: { className: string }) {
  return <div className={classNames(styles.orb, className)} />
}
