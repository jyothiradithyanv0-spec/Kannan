'use client';
import { useState, useEffect } from 'react';
import { Toggle } from '@radix-ui/react-toggle';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <Toggle
      className="fixed top-6 right-6 glass p-3 rounded-2xl z-50 cursor-pointer"
      onPressedChange={() => setDarkMode(!darkMode)}
    >
      <motion.div animate={{ rotate: darkMode ? 360 : 0 }}>
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </motion.div>
    </Toggle>
  );
}
