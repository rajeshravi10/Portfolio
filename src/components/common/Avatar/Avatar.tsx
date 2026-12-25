import photo from '@/assets/profile-photo.webp'
import { classNames } from '@/utils/classNames'
import styles from './Avatar.module.css'

interface AvatarProps {
  /** Width and height, in px */
  size: number
  alt: string
  loading?: 'eager' | 'lazy'
  className?: string
}

export function Avatar({ size, alt, loading, className }: AvatarProps) {
  return (
    <img
      className={classNames(styles.avatar, className)}
      src={photo}
      alt={alt}
      width={size}
      height={size}
      loading={loading}
    />
  )
}
