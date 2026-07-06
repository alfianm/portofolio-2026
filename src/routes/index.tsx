import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '~/components/sections/Hero/Hero'
import { FeaturedProjects } from '~/components/sections/FeaturedProjects/FeaturedProjects'
import { Skills } from '~/components/sections/Skills/Skills'
import { About } from '~/components/sections/About/About'
import { Contact } from '~/components/sections/Contact/Contact'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Skills />
      <About />
      <Contact />
    </>
  )
}
