import { Card } from '@/components/common'
import { classNames } from '@/utils/classNames'
import styles from './SkillList.module.css'

export function SkillList({ skills }: { skills: readonly string[] }) {
  return (
    <Card className={styles.list}>
      {skills.map((skill) => <span key={skill} className={classNames('rise', styles.chip)}>{skill}</span>)}
    </Card>
  )
}
