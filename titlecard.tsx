'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface TiltCardProps {
  image: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

export default function TiltCard({ image, title, description, tech, github, demo }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(x, [-100, 100], [-20, 20]), { stiffness: 100 });
  const rotateY = useSpring(useTransform(y, [-100, 100], [20, -20]), { stiffness: 100 });
  const scale = useSpring(useTransform(x, [-100, 100], [0.9, 1.1]), { stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width - 0.5) * 200;
    const yPct = (mouseY / height - 0.5) * 200;
    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.div
      ref={ref}
      className="glass p-8 rounded-3xl h-96 w-full group cursor-pointer relative overflow-hidden"
      onMouseMove={handleMouseMove}
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        rotateX,
        rotateY,
        scale,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta/20 to-sky/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
        <Image src={image} alt={title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
      </div>
      <h3 className="text-2xl font-bold mb-3 neon-glow">{title}</h3>
      <p className="text-lg mb-6 opacity-80">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((t) => (
          <span key={t} className="px-3 py-1 bg-sky/20 rounded-full text-sm font-medium">{t}</span>
        ))}
      </div>
      <div className="flex gap-4">
        {github && <a href={github} className="glass px-4 py-2 rounded-xl hover:neon-glow transition-all">GitHub</a>}
        {demo && <a href={demo} className="glass px-4 py-2 rounded-xl bg-terracotta/30 hover:bg-terracotta/50 transition-all">Demo</a>}
      </div>
    </motion.div>
  );
}
