export interface Project {
  name: string
  kind: string
  points: readonly string[]
  stack: string
  hasDemo?: boolean
}

export const projects: readonly Project[] = [
  {
    name: 'Pulse, India',
    kind: 'Enterprise workflow, intake and billing platform · Adnet Global',
    points: [
      'Host shell and 5 independently deployable micro-frontends',
      'Real-time bulk operations for up to 10,000 jobs',
      'AI-assisted actions that stream results over SSE and render them progressively',
      'Infinite-scroll grids, query builder, intake review and billing flows',
    ],
    stack: 'React 19 · TypeScript · Redux Toolkit · MUI · AG Grid · SSE · Module Federation',
    hasDemo: true,
  },
  {
    name: 'Paxia, USA',
    kind: 'Asset management ERP for airline operations',
    points: [
      '30% faster UI and 25% faster table operations',
      'Secure SSO and role-based access, 40% fewer unauthorized access incidents',
      '28% faster load times during peak airline operations',
    ],
    stack: 'React · Zustand · React Hook Form · AG Grid · Keycloak',
  },
  {
    name: 'Infinity Fashion, Australia',
    kind: 'Kids apparel e-commerce',
    points: [
      'Mobile-first design, 25% more mobile conversions',
      'Accessibility compliance score up 40%',
      'Cross-browser fixes that cut user complaints by 50%',
    ],
    stack: 'React · HTML · CSS · JavaScript · Bootstrap · Tailwind',
  },
  {
    name: 'Airpaz, Canada',
    kind: 'Flight and hotel booking platform',
    points: [
      '25% faster page navigation',
      'JWT-secured payments, 40% fewer fraudulent login attempts',
      'Jest testing, 35% fewer post-release defects',
    ],
    stack: 'React · Redux Toolkit · Tailwind · Bootstrap · Jest',
  },
]

export const demoSteps: readonly string[] = [
  'Request sent',
  'Reading the sample document',
  'Found: title, author, due date',
  'Drafting a short summary',
  'Done. Ready for your review',
]
