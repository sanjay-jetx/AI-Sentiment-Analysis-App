import React from 'react';
import { motion } from 'framer-motion';

export default function InputBox({ text, setText, onAnalyze, disabled }) {
  const isEmpty = text.trim().length === 0;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-sm transition-all focus-within:border-zinc-700 hover:border-zinc-800/80">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={disabled}
        placeholder="Type a review, message, or let your thoughts flow..."
        className="w-full h-32 bg-transparent text-zinc-100 placeholder-zinc-500 resize-none outline-none font-medium leading-relaxed"
      />
      
      <div className="flex items-center justify-between mt-4">
        <span className="text-xs text-zinc-500 font-medium tracking-wide">
          {text.length} characters
        </span>
        
        <motion.button
          onClick={onAnalyze}
          disabled={disabled || isEmpty}
          whileHover={!(disabled || isEmpty) ? { scale: 1.02 } : {}}
          whileTap={!(disabled || isEmpty) ? { scale: 0.98 } : {}}
          className={`
            px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
            ${disabled || isEmpty 
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-900/20 hover:shadow-blue-900/40 hover:from-blue-500 hover:to-indigo-500'
            }
          `}
        >
          {disabled ? 'Analyzing...' : 'Analyze Sentiment'}
        </motion.button>
      </div>
    </div>
  );
}
