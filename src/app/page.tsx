import Hero from '@/components/sections/home/Hero'
import About from '@/components/sections/home/About'
import Features from '@/components/sections/home/Features'
import Timeline from '@/components/sections/home/Timeline'
import Testimonials from '@/components/sections/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="timeline">
        <Timeline />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
    </>
  )
}