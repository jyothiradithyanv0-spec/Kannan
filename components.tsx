'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const timeline = [
  { year: '2024', event: 'BTech CS & DS, VIT Chennai', icon: '🎓' },
  { year: 'Palakkad', event: 'Roots in Kerala culture & Malayalam music', icon: '🎵' },
  { year: 'Now', event: 'Mastering C, DSA, storytelling through code', icon: '🚀' },
];

export default function About() {
  return (
    <section className="py-32 px-4 max-w-6xl mx-auto z-10">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-terracotta to-sky bg-clip-text text-transparent mb-12">My Journey</h2>
          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div key={item.year} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{item.icon}</span>
                  <div>
                    <div className="font-bold text-2xl mb-2">{item.year}</div>
                    <p>{item.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-12 text-xl opacity-80">Passionate about C programming, data structures, and blending tech with Malayalam storytelling & music.</p>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring' }}
        >
          <div className="glass p-12 rounded-3xl w-full aspect-square relative">
            <Image src="/profile.jpg" alt="Profile" fill className="rounded-2xl object-cover" />
            <div className="absolute inset-0 bg-gradient-circular from-terracotta/30 rounded-2xl opacity-0 hover:opacity-100 transition-all" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
