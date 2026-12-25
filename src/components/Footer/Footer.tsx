import { ButtonLink } from '@/components/common'
import { socialLinks } from '@/data/social'
import { classNames } from '@/utils/classNames'
import styles from './Footer.module.css'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  if (socialLinks.length === 0) return null

  return (
    <footer className={classNames('wrap', styles.footer)}>
      <ul className={styles.links}>
        {socialLinks.map(({ name, url }) => (
          <li key={name}>
            <ButtonLink
              variant="secondary"
              className={styles.link}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} profile (opens in a new tab)`}
            >
              <SocialIcon name={name} />
            </ButtonLink>
          </li>
        ))}
      </ul>
    </footer>
  )
}
