import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Adds the picture shown when the site is shared (LinkedIn, WhatsApp, Slack).
 * Those sites need its full address. Vercel supplies the production domain at build time;
 * set SITE_URL (for example https://example.com) to use a different one.
 */
function linkPreview(): Plugin {
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (process.env.SITE_URL ?? (vercelDomain && `https://${vercelDomain}`))?.replace(/\/+$/, '')

  return {
    name: 'link-preview',
    transformIndexHtml() {
      if (!siteUrl) return []
      const image = `${siteUrl}/link-preview.jpg`
      const alt = 'Rajeshkumar R'
      const tags = [
        { property: 'og:url', content: `${siteUrl}/` },
        { property: 'og:image', content: image },
        { property: 'og:image:type', content: 'image/jpeg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '1200' },
        { property: 'og:image:alt', content: alt },
        { name: 'twitter:image', content: image },
        { name: 'twitter:image:alt', content: alt },
      ]
      return tags.map((attrs) => ({ tag: 'meta', attrs, injectTo: 'head' as const }))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), linkPreview()],
  // Reads the "@/..." import alias from tsconfig.app.json
  resolve: { tsconfigPaths: true },
})
