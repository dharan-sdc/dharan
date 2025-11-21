import About from '@/components/About'
import BlogSection from '@/components/BlogSection'
import Certificates from '@/components/Certificates'
import ContactSection from '@/components/Contact'
import Experience from '@/components/Experience'
import ExperienceTimeline from '@/components/ExperienceTimeline'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import React from 'react'

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <ExperienceTimeline />
      <Certificates />
      <Projects />
      <BlogSection />
      <ContactSection />
    </div>
  )
}

export default Home