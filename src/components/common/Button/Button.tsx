import type { ComponentProps } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'contrast' | 'light' | 'outline'

type ButtonProps = ComponentProps<'button'> & { variant: Variant }
type ButtonLinkProps = ComponentProps<'a'> & { variant: Variant }

export function Button({ variant, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={classNames(styles.btn, styles.native, styles[variant], className)} {...props} />
}

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <a className={classNames(styles.btn, styles[variant], className)} {...props} />
}
