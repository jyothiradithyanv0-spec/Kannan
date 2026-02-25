'use client';
import { motion } from 'framer-motion';
import NebulaBackground from '@/components/NebulaBackground';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <NebulaBackground />
      <Hero />
      <About />
      <Skills />
      <Projects />
    </main>
  );
}
