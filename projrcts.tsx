'use client';
import TiltCard from './ui/TiltCard';
import { motion } from 'framer-motion';

const projects = [
  {
    image: '/projects/matrix-ops.png',
    title: 'Matrix Operations Analyzer',
    description: 'Advanced matrix manipulation tool with statistical analysis and optimization algorithms.',
    tech: ['C', 'Pointers', 'Data Analysis'],
    github: 'https://github.com/jyothi/matrix-ops',
  },
  {
    image: '/projects/recursion-viz.png',
    title: 'Recursion Stack Visualizer',
    description: 'Interactive visualizer for recursion call stacks, pointers, and memory usage in C.',
    tech: ['C', 'Recursion', 'DSA'],
    github: 'https://github.com/jyothi/recursion-viz',
    demo: 'https://recursion-viz.jyothi.dev',
  },
  {
    image: '/projects/malayalam-reel.png',
    title: 'Malayalam Reel Screenplay Tool',
    description: 'Creative writing app for Malayalam story reels with script formatting and export.',
    tech: ['React', 'TypeScript', 'Python Backend'],
    github: 'https://github.com/jyothi/malayalam-reel',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-4 max-w-7xl mx-auto z-10">
      <motion.div className="text-center mb-20" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
        <h2 className="text-5xl font-bold bg-gradient-to-r from-terracotta to-sky bg-clip-text text-transparent mb-6">Featured Projects</h2>
        <p className="text-xl opacity-80 max-w-2xl mx-auto">Levitating creations defying gravity</p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {projects.map((project, i) => (
          <TiltCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
