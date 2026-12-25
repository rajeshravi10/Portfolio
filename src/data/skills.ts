export interface SkillGroup {
  label: string
  skills: readonly string[]
}

export const skillGroups: readonly SkillGroup[] = [
  {
    label: 'Frontend',
    skills: [
      'React.js 19', 'Redux', 'Redux Toolkit', 'Zustand', 'React Router', 'React Query', 'React Hook Form',
      'JavaScript ES6+', 'TypeScript', 'HTML5', 'CSS3', 'SASS', 'Material UI', 'Emotion', 'Bootstrap', 'Tailwind CSS',
    ],
  },
  {
    label: 'Architecture',
    skills: [
      'Micro-frontends', 'Webpack 5 Module Federation', 'Server-Sent Events', 'Shared component libraries',
      'Error boundaries', 'Code splitting', 'Lazy loading',
    ],
  },
  {
    label: 'Data and UI',
    skills: ['AG Grid', 'D3.js', 'Chart.js', 'Metabase', 'Responsive design', 'WCAG accessibility'],
  },
  {
    label: 'API and auth',
    skills: [
      'AI response streaming (SSE)', 'REST API integration', 'Axios interceptors', 'JWT', 'OAuth 2.0 / OIDC',
      'Keycloak SSO, PKCE', 'Postman', 'Chatbot / chat UI integration',
    ],
  },
  {
    label: 'Tools and testing',
    skills: [
      'Git', 'GitHub', 'Azure DevOps', 'Jira', 'Agile / Scrum', 'Webpack', 'ESLint', 'Prettier',
      'Chrome DevTools', 'Lighthouse', 'Jest', 'React Testing Library',
    ],
  },
]
