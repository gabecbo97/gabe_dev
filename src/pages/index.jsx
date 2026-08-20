import React from "react"
import Nav from "../components/Nav"
import Hero from "../components/Hero"
import ShowcaseSection from "../components/ShowcaseSection"
import Hi from "../components/Hi"
import Process from "../components/Process"
import Testimonials from "../components/Testimonials"
import Projects from "../components/Projects"
import Tools from "../components/Tools"
import ContactCTA from "../components/Contact"

/* Ordem espelhando o original:
   hero → showcase → intro/Hi → processo → depoimentos → projetos →
   ferramentas (no lugar do pricing) → contato */
const IndexPage = () => {
  return (
    <>
      <Nav />
      <Hero />
      <ShowcaseSection />
      <Hi />
      <Process />
      <Testimonials />
      <Projects />
      <Tools />
      <ContactCTA />
    </>
  )
}

export default IndexPage
