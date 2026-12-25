import { useState } from 'react'
import { contact, profile } from '../data/profile'
import styles from './Contact.module.css'
import { Reveal } from './Section'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      // Clipboard blocked or unavailable: the address is still shown below.
    }
  }

  return (
    <Reveal id="contact" className={`wrap ${styles.section}`}>
      <div className={styles.panel}>
        <div className={`orb ${styles.orb}`} />
        <h2 className={styles.title}>{contact.title}</h2>
        <p className={styles.text}>{contact.text}</p>
        <div className={styles.actions}>
          <a className={`btn ${styles.primary}`} href={`mailto:${profile.email}`}>Email me</a>
          <button type="button" className={`btn ${styles.outline} ${styles.copy}`} onClick={copyEmail}>
            {copied ? 'Email copied' : 'Copy email'}
          </button>
          <a className={`btn ${styles.outline}`} href="#top">Back to top</a>
          <a className={`btn ${styles.outline}`} href={profile.resumeUrl} download>Download resume</a>
        </div>
        <p className={styles.details}>{`${profile.email} · ${profile.phone}`}</p>
      </div>
    </Reveal>
  )
}
