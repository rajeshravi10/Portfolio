export interface Service {
  title: string
  text: string
}

export const services: readonly Service[] = [
  { title: 'Web apps in React', text: 'Responsive, scalable apps with React, TypeScript and clean state management.' },
  { title: 'Dashboards and data grids', text: 'Analytics views with AG Grid, D3.js, Chart.js and embedded Metabase.' },
  { title: 'AI and real-time features', text: 'AI responses and live progress streamed to your UI with Server-Sent Events.' },
  { title: 'Secure sign-in and roles', text: 'Keycloak SSO, OAuth 2.0 / OIDC, JWT and role-based access.' },
  { title: 'Micro-frontends and UI libraries', text: 'Module Federation apps and reusable shared components.' },
  { title: 'Speed and accessibility', text: 'Lazy loading, code splitting, Lighthouse tuning and WCAG fixes.' },
]
