export interface Job {
  period: string
  title: string
  text: string
}

export const jobs: readonly Job[] = [
  {
    period: 'Dec 2025 – Present',
    title: 'Software Engineer · Adnet Global',
    text: 'React 19 and TypeScript micro-frontends, Keycloak SSO with permission-based routes, a central Axios layer, live bulk-operation tracking, streamed AI responses, a shared UI library, tests and Azure DevOps CI/CD. Features owned from API contract to release.',
  },
  {
    period: 'Dec 2024 – Nov 2025',
    title: 'Software Engineer · Carvewing Solutions',
    text: '25% less rendering time with Redux Toolkit and hooks, and 35% better performance through lazy loading and code splitting. Mentored 3 junior developers.',
  },
  {
    period: 'Apr 2019 – Sep 2024',
    title: 'Frontend Developer · Loginomic Tech Solutions',
    text: 'Enterprise React apps with 40% higher engagement, AG Grid and D3.js dashboards that cut manual reporting time by 50%, and role-based access for 10,000+ users.',
  },
]

export const education = 'Education: B.E. Electrical & Electronics Engineering, Anna University, 2014 – 2018'
