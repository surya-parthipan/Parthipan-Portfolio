import { createFileRoute } from '@tanstack/react-router'
import {
  Navigation,
  Hero,
  TechStack,
  Projects,
  Experience,
  Contact,
} from '@/components/portfolio'

export const Route = createFileRoute('/_public/')({
  component: Index,
})

function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <Hero />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
