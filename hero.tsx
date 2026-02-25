'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-4 pt-20 z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="glass p-12 rounded-3xl max-w-4xl mx-auto"
      >
        <motion.h1
          className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-terracotta to-sky bg-clip-text text-transparent mb-6 neon-glow"
          style={{ textShadow: '0 0 30px rgba(230,80,27,0.5)' }}
        >
          Jyothiradithyan V
          <span className="block text-2xl opacity-80">(25MID1014)</span>
        </motion.h1>
        <p className="text-2xl md:text-4xl mb-12 font-light">Code. Create. Elevate.</p>
        <motion.div
          className="w-48 h-48 mx-auto mb-12 rounded-full overflow-hidden glass border-4 border-white/30"
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <Image src="/profile.jpg" alt="Jyothiradithyan V" width={200} height={200} className="object-cover" />
        </motion.div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/projects">
            <motion.button className="glass px-8 py-4 rounded-2xl font-medium flex items-center gap-2 neon-glow hover:scale-105 transition-all duration-300"
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects <ArrowRight size={20} />
            </motion.button>
          </Link>
          <Link href="/contact">
            <motion.button className="glass px-8 py-4 rounded-2xl font-medium flex items-center gap-2 bg-terracotta/20 hover:bg-terracotta/40 transition-all duration-300"
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact <Mail size={20} />
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
