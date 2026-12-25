export const profile = {
  email: 'rajeshkumarravichandran10@gmail.com',
  phone: '+91 99439 17988',
  resumeUrl: '/Rajeshkumar%20R%20Resume%20Frontend.pdf',
} as const

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
] as const

export const hero = {
  availability: 'Available for freelance projects · Bangalore, India',
  title: { before: 'I build fast, ', highlight: 'interactive web apps', after: ' that your users enjoy.' },
  intro:
    "I'm Rajeshkumar R, a React.js and frontend engineer with 8+ years of experience in React, TypeScript, dashboards, real-time features, chatbot integration and secure sign-in.",
} as const

export const contact = {
  title: 'Have a project in mind?',
  text: 'Tell me what you need, your timeline and your budget range.',
} as const

export const techStrip: readonly string[] = [
  'React 19', 'TypeScript', 'Redux Toolkit', 'Micro-frontends', 'React Query',
  'Material UI', 'AG Grid', 'D3.js', 'Keycloak SSO', 'Tailwind CSS',
]

export interface Stat {
  value: string
  label: string
}

export const stats: readonly Stat[] = [
  { value: '8+', label: 'years building web apps' },
  { value: '30%+', label: 'faster load times' },
  { value: '10,000', label: 'jobs per real-time bulk operation' },
  { value: '10,000+', label: 'users on secured access' },
]
