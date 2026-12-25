import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/sora/latin-500.css'
import '@fontsource/sora/latin-700.css'
import './styles/theme.css'
import './styles/global.css'
import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App from './App'

const root = createRoot(document.getElementById('app')!)

// Render before the page finishes loading, so the browser can still jump to a
// #section link or restore the scroll position after a reload.
flushSync(() =>
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  ),
)
