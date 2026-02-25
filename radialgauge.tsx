'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface RadialGaugeProps {
  name: string;
  percent: number;
  color: string;
  delay: number;
  isInView: boolean;
}

export default function RadialGauge({ name, percent, color, delay, isInView }: RadialGaugeProps) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (isInView && pathRef.current) {
      pathRef.current.style.strokeDashoffset = '0';
    }
  }, [isInView]);

  const circumference = 283; // 2 * π * 45
  const offset = circumference - (percent / 100) * circumference;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ delay, duration: 0.8 }}
      className="text-center"
    >
      <svg className="w-48 h-48 mx-auto mb-6" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r="45"
          stroke="currentColor"
          strokeWidth="12"
          fill="none"
          strokeOpacity="0.1"
          className={`text-${color}`}
        />
        <motion.circle
          ref={pathRef}
          cx="80"
          cy="80"
          r="45"
          stroke="currentColor"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: isInView ? offset : circumference }}
          transition={{ delay: delay + 0.5, duration: 1.5 }}
          className={`text-${color}`}
        />
        <text x="80" y="85" textAnchor="middle" className="font-bold text-3xl fill-current" style={{ fontSize: '2rem' }}>
          {percent}%
        </text>
      </svg>
      <h3 className="text-2xl font-bold">{name}</h3>
    </motion.div>
  );
}
