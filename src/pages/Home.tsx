import useScrollReveal from '../hooks/useScrollReveal'
import '../styles/motion.css'
import Header from '../components/layout/Header'
import Hero from '../components/home/Hero'
import Partners from '../components/home/Partners'
import Mission from '../components/home/Mission'
import Impact from '../components/home/Impact'
import Programs from '../components/home/Programs'
import Community from '../components/home/Community'
import Resources from '../components/home/Resources'

import '../styles/hero.css'
import '../styles/foundation.css'
import '../styles/community.css'

export default function Home() {
  useScrollReveal()

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:p-4"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Partners />
        <Mission />
        <Impact />
        <Programs />
        <Community />
        <Resources />
      </main>
    </>
  )
}
