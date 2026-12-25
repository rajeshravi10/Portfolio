import { Orb, Reveal } from '@/components/common'
import { contact } from '@/data/profile'
import { classNames } from '@/utils/classNames'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <Reveal id="contact" className={classNames('wrap', styles.section)}>
      <div className={styles.panel}>
        <Orb className={styles.orb} />
        <h2 className={styles.title}>{contact.title}</h2>
        <p className={styles.text}>{contact.text}</p>
        <p className={styles.note}>{contact.note}</p>
      </div>
    </Reveal>
  )
}
