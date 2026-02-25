'use client';
import { Canvas } from '@react-three/fiber';
import { Stars, Cloud } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

export default function NebulaBackground() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas>
        <ambientLight intensity={0.5} />
        <Stars radius={100} depth={50} count={5000} factor={7} saturation={0} fade speed={1} />
        <Cloud position={[0, 0, -10]} speed={0.1} opacity={0.3} />
        {/* Custom nebula particles */}
        <points>
          <sphereGeometry args={[0.1, 32, 32]} />
          <pointsMaterial color="#E6501B" size={0.005} transparent opacity={0.8} />
        </points>
      </Canvas>
    </div>
  );
}
