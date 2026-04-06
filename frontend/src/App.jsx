import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InputBox from './components/InputBox';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });

      if (!response.ok) {
        throw new Error('Analysis failed. Backend might be down or returned an error.');
      }

      const data = await response.json();
      if (data.status === 'success') {
        setResult(data.data);
      } else {
        throw new Error('Unexpected response format from server.');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0e0e] text-zinc-100 flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8 font-sans selection:bg-blue-500/30">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mb-10 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl shadow-sm">
            <Sparkles className="w-5 h-5 text-blue-400" />
          </div>
          <h1 className="text-xl font-medium tracking-tight text-white">Sentiment AI</h1>
        </div>
      </motion.div>

      {/* Main Content */}
      <main className="w-full max-w-2xl flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <InputBox 
            text={text} 
            setText={setText} 
            onAnalyze={handleAnalyze} 
            disabled={loading} 
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loader"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <Loader />
            </motion.div>
          )}

          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 py-4 bg-red-950/30 border border-red-900/50 rounded-2xl text-red-400 text-sm"
            >
              {error}
            </motion.div>
          )}

          {result && !loading && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <ResultCard data={result} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
