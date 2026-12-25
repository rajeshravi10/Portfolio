import { ButtonLink, Orb, Reveal } from '@/components/common'
import { contact, profile } from '@/data/profile'
import { classNames } from '@/utils/classNames'
import styles from './Contact.module.css'
import { CopyEmailButton } from './CopyEmailButton'

export function Contact() {
  return (
    <Reveal id="contact" className={classNames('wrap', styles.section)}>
      <div className={styles.panel}>
        <Orb className={styles.orb} />
        <h2 className={styles.title}>{contact.title}</h2>
        <p className={styles.text}>{contact.text}</p>
        <div className={styles.actions}>
          <ButtonLink variant="light" href={`mailto:${profile.email}`}>Email me</ButtonLink>
          <CopyEmailButton email={profile.email} />
          <ButtonLink variant="outline" href="#top">Back to top</ButtonLink>
          <ButtonLink variant="outline" href={profile.resumeUrl} download>Download resume</ButtonLink>
        </div>
        <p className={styles.details}>{`${profile.email} · ${profile.phone}`}</p>
      </div>
    </Reveal>
  )
}
