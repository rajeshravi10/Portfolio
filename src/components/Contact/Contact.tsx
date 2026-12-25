import { Avatar, ButtonLink, Orb, Reveal } from '@/components/common'
import { contact, profile } from '@/data/profile'
import { classNames } from '@/utils/classNames'
import styles from './Contact.module.css'
import { CopyEmailButton } from './CopyEmailButton'

const [emailName, emailDomain] = profile.email.split('@')

export function Contact() {
  return (
    <Reveal id="contact" className={classNames('wrap', styles.section)}>
      <div className={styles.panel}>
        <Orb className={styles.orb} />
        <h2 className={styles.title}>{contact.title}</h2>
        <p className={styles.text}>{contact.text}</p>
        <div className={styles.row}>
          <div className={styles.actions}>
            <ButtonLink variant="light" href={`mailto:${profile.email}`}>Email me</ButtonLink>
            <CopyEmailButton email={profile.email} />
            <ButtonLink variant="outline" href={profile.resumeUrl} download>Download resume</ButtonLink>
          </div>
          <Avatar className={styles.photo} size={72} alt="Rajeshkumar R" loading="lazy" />
        </div>
        {/* <wbr> lets a long address wrap after the @ on narrow phones */}
        <p className={styles.details}>{emailName}@<wbr />{`${emailDomain} · ${profile.phone}`}</p>
      </div>
    </Reveal>
  )
}
