export interface Service {
  title: string
  text: string
}

export const services: readonly Service[] = [
  { title: 'Web apps in React', text: 'Responsive, scalable apps with React, TypeScript and Material UI.' },
  { title: 'Dashboards and data grids', text: 'Responsive SaaS, admin and analytics dashboards with AG Grid, D3.js, Chart.js and embedded Metabase.' },
  { title: 'AI and real-time features', text: 'AI responses and live progress streamed to your UI with Server-Sent Events.' },
  { title: 'Secure sign-in and roles', text: 'Keycloak SSO, OAuth 2.0 / OIDC, JWT and role-based access.' },
  { title: 'Micro-frontends and UI libraries', text: 'Module Federation apps and reusable shared components.' },
  { title: 'Speed and accessibility', text: 'Lazy loading, code splitting, Lighthouse tuning and WCAG fixes.' },
  { title: 'Figma to React', text: 'Your Figma designs turned into responsive, reusable React components.' },
  { title: 'API integration and state', text: 'REST APIs connected to your UI, with predictable state in Redux Toolkit.' },
  { title: 'Existing app maintenance', text: 'Fixes, updates and new features for the React app you already have.' },
]
