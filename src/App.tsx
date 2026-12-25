import { domAnimation, LazyMotion } from 'motion/react'
import { useCallback, useState } from 'react'
import { BackToTop } from '@/components/common'
import { Contact } from '@/components/Contact'
import { Experience } from '@/components/Experience'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { Skills } from '@/components/Skills'
import { Stats } from '@/components/Stats'
import { TechStrip } from '@/components/TechStrip'
import { Work } from '@/components/Work'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <LazyMotion features={domAnimation} strict>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <TechStrip />
        <Stats />
        <Services />
        <Work />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop onActivate={closeMenu} />
    </LazyMotion>
  )
}
