import { hero, profile } from '../data/profile'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`orb ${styles.orbTeal}`} />
      <div className={`orb ${styles.orbAmber}`} />
      <div className={`wrap rise ${styles.inner}`}>
        <p className={styles.availability}>{hero.availability}</p>
        <h1 className={styles.title}>
          {hero.title.before}<span className="grad">{hero.title.highlight}</span>{hero.title.after}
        </h1>
        <p className={styles.intro}>{hero.intro}</p>
        <div className={styles.actions}>
          <a className={`btn ${styles.primary}`} href="#contact">Start a project</a>
          <a className={`btn ${styles.secondary}`} href="#work">See my work</a>
          <a className={`btn ${styles.secondary}`} href={profile.resumeUrl} download>Download resume</a>
        </div>
      </div>
    </section>
  )
}
