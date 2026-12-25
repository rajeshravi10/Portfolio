import { useState } from 'react'
import { Section, Tabs } from '@/components/common'
import { skillGroups } from '@/data/skills'
import { SkillList } from './SkillList'

const labels = skillGroups.map(({ label }) => label)

export function Skills() {
  const [tab, setTab] = useState(0)
  const { label, skills } = skillGroups[tab]

  return (
    <Section id="skills" title="Skills" titleGap={24}>
      <Tabs labels={labels} active={tab} onSelect={setTab} />
      {/* The key replays the entrance animation when the tab changes */}
      <SkillList key={label} skills={skills} />
    </Section>
  )
}
