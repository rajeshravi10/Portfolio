import { ButtonLink, GradientText, Orb } from '@/components/common'
import { hero, profile } from '@/data/profile'
import { classNames } from '@/utils/classNames'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <Orb className={styles.orbTeal} />
      <Orb className={styles.orbAmber} />
      <div className={classNames('wrap', 'rise', styles.inner)}>
        <p className={styles.availability}>{hero.availability}</p>
        <h1 className={styles.title}>
          {hero.title.before}<GradientText>{hero.title.highlight}</GradientText>{hero.title.after}
        </h1>
        <p className={styles.intro}>{hero.intro}</p>
        <div className={styles.actions}>
          <ButtonLink variant="primary" href="#contact">Start a project</ButtonLink>
          <ButtonLink variant="secondary" href="#work">See my work</ButtonLink>
          <ButtonLink variant="secondary" href={profile.resumeUrl} download>Download resume</ButtonLink>
        </div>
      </div>
    </section>
  )
}
