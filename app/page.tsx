import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Certificates from '@/components/Certificates';
import Projects from '@/components/Projects';
import BlogSection from '@/components/BlogSection';
import Contact, { Footer } from '@/components/Contact';

export const metadata = {
  title: 'ZentroX - Dharan Hub',
  description: 'Explore my portfolio showcasing projects, skills, and experience in full stack development.',
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certificates />
        <Projects />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
