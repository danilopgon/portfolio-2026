import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Projects from '@/components/sections/Projects'
import Tooling from '@/components/sections/Tooling'
import Contact from '@/components/sections/Contact'
import { getExperiencesByLocale } from '@/lib/career'
import { projectCards } from '@/lib/projects'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects projects={projectCards()} />
      <Tooling />
      <Experience experiencesByLocale={getExperiencesByLocale()} />
      <Contact />
    </>
  )
}
