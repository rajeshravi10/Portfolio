import aiRealtime from '@/assets/services/cover-ai-realtime.webp'
import apiState from '@/assets/services/cover-api-state.webp'
import chatbot from '@/assets/services/cover-chatbot.webp'
import comboAiDashboard from '@/assets/services/cover-combo-ai-dashboard.webp'
import comboFigmaDashboard from '@/assets/services/cover-combo-figma-dashboard.webp'
import comboHealthCheck from '@/assets/services/cover-combo-health-check.webp'
import comboSecureAdmin from '@/assets/services/cover-combo-secure-admin.webp'
import figmaToReact from '@/assets/services/cover-figma-to-react.webp'
import microFrontends from '@/assets/services/cover-micro-frontends.webp'
import reactBugFixing from '@/assets/services/cover-react-bug-fixing.webp'
import reactDashboard from '@/assets/services/cover-react-dashboard.webp'
import secureSignIn from '@/assets/services/cover-secure-sign-in.webp'
import speedAccessibility from '@/assets/services/cover-speed-accessibility.webp'
import testingCicd from '@/assets/services/cover-testing-cicd.webp'

export interface Service {
  title: string
  text: string
  /** Cover image, 800 x 600 */
  image: string
  alt: string
}

export interface ServiceGroup {
  label: string
  services: readonly Service[]
}

export const serviceGroups: readonly ServiceGroup[] = [
  {
    label: 'Services',
    services: [
      {
        title: 'Figma to React',
        text: 'Your Figma design turned into responsive, reusable React components.',
        image: figmaToReact,
        alt: 'A wireframe on the left becoming a finished page on the right',
      },
      {
        title: 'React Dashboards',
        text: 'Data tables and charts connected to your API.',
        image: reactDashboard,
        alt: 'A dashboard with three summary cards, a bar chart and a data table',
      },
      {
        title: 'React Bug Fixing',
        text: 'Fixes and improvements for your existing React app.',
        image: reactBugFixing,
        alt: 'A checklist with all five items ticked off',
      },
      {
        title: 'Speed and Accessibility',
        text: 'Faster loading and easier use for everyone.',
        image: speedAccessibility,
        alt: 'A speed gauge near its maximum, above load time, bundle size and accessibility bars',
      },
      {
        title: 'AI and Real-time UI',
        text: 'Streamed AI responses and live progress with Server-Sent Events.',
        image: aiRealtime,
        alt: 'Lines of text still being written, above a progress bar',
      },
      {
        title: 'Chatbot Integration',
        text: 'A chat window in your web app, connected to your chatbot or AI API.',
        image: chatbot,
        alt: 'Chat window with messages and a text box',
      },
      {
        title: 'Secure Sign-in and Roles',
        text: 'Keycloak or OAuth login with role-based access.',
        image: secureSignIn,
        alt: 'A padlock beside three roles: admin, editor and viewer',
      },
      {
        title: 'Micro-frontends and UI Library',
        text: 'Module Federation apps and shared components.',
        image: microFrontends,
        alt: 'A host app containing modules A, B and C, built on a shared UI library',
      },
      {
        title: 'API and State Management',
        text: 'REST APIs connected with Redux Toolkit, React Query or Zustand.',
        image: apiState,
        alt: 'Data flowing from a REST API through state to your UI',
      },
      {
        title: 'Testing and Release Setup',
        text: 'Jest, React Testing Library and CI/CD checks.',
        image: testingCicd,
        alt: 'Four completed steps in a line: code, test, build and release',
      },
    ],
  },
  {
    label: 'Packages',
    services: [
      {
        title: 'Figma to Live Dashboard',
        text: 'Your design built as a dashboard with real API data.',
        image: comboFigmaDashboard,
        alt: 'A wireframe becoming a finished page, next to a dashboard with charts and a table',
      },
      {
        title: 'AI-Powered Dashboard',
        text: 'A dashboard where AI results appear as they are generated.',
        image: comboAiDashboard,
        alt: 'A dashboard with charts, next to text still being written above a progress bar',
      },
      {
        title: 'Secure Admin Panel',
        text: 'Sign-in, roles, data tables and forms.',
        image: comboSecureAdmin,
        alt: 'Three panels: a padlock with user roles, a dashboard, and data flowing from an API to the UI',
      },
      {
        title: 'React App Health Check',
        text: 'Bug fixes, speed improvements and tests.',
        image: comboHealthCheck,
        alt: 'Three panels: a completed checklist, a speed gauge, and steps from code to release',
      },
    ],
  },
]
