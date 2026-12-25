import { Section } from '@/components/common'
import { education, jobs } from '@/data/experience'
import styles from './Experience.module.css'
import { JobCard } from './JobCard'

export function Experience() {
  return (
    <Section id="experience" title="Experience" titleGap={32}>
      <div className={styles.list}>
        {jobs.map((job) => <JobCard key={job.period} job={job} />)}
        <p className={styles.education}>{education}</p>
      </div>
    </Section>
  )
}
