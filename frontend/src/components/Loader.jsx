import React from 'react';
import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
      {/* Animated Gradient Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-zinc-800/20 to-zinc-900"
        animate={{ x: ['-100%', '100%'] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "linear"
        }}
        style={{ width: '200%' }}
      />
      
      <div className="relative z-10">
        <div className="h-4 w-24 bg-zinc-800 rounded-md mb-6" />
        <div className="flex gap-4 mb-8">
          <div className="h-8 w-20 bg-zinc-800 rounded-full" />
          <div className="h-8 w-24 bg-zinc-800 rounded-full" />
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <div className="h-3 w-32 bg-zinc-800 rounded-md" />
            <div className="h-3 w-8 bg-zinc-800 rounded-md" />
          </div>
          <div className="h-1.5 w-full bg-zinc-800 rounded-full" />
        </div>
      </div>
    </div>
  );
}
