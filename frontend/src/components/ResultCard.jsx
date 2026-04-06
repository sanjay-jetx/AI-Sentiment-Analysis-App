import React from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

const sentimentColors = {
  positive: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', bar: 'bg-emerald-500' },
  negative: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/20', bar: 'bg-red-500' },
  neutral: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', border: 'border-yellow-500/20', bar: 'bg-yellow-500' }
};

export default function ResultCard({ data }) {
  const [copied, setCopied] = useState(false);
  const finalLabel = data.final_sentiment.label.toLowerCase();
  const confMap = { low: 33, medium: 66, high: 100 };
  const confidenceScore = confMap[data.final_sentiment.confidence] || 50;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colors = sentimentColors[finalLabel] || sentimentColors.neutral;

  return (
    <div className="flex flex-col gap-4">
      {/* Overview Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-4 right-4">
          <button 
            onClick={handleCopy}
            className="p-2 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors"
            title="Copy Results"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        <h3 className="text-sm font-medium text-zinc-400 mb-6">Final Analysis</h3>
        
        <div className="flex items-center gap-4 mb-8">
          <div className={`px-4 py-1.5 rounded-full text-sm font-medium border capitalize ${colors.bg} ${colors.text} ${colors.border}`}>
            {finalLabel}
          </div>
          <span className="text-zinc-500 text-sm">
            {data.final_sentiment.confidence} confidence
          </span>
        </div>

        {/* Confidence Progress Bar */}
        <div>
          <div className="flex justify-between text-xs font-medium mb-2">
            <span className="text-zinc-500">Confidence Score</span>
            <span className={colors.text}>{confidenceScore}%</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${confidenceScore}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`h-full rounded-full ${colors.bar}`}
            />
          </div>
        </div>
      </div>

      {/* Model Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* HuggingFace */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">HuggingFace Model</h4>
          <div className="flex flex-col gap-1">
            <span className="text-lg font-medium text-zinc-200 capitalize">
              {data.huggingface.sentiment.toLowerCase()}
            </span>
            <span className="text-sm text-zinc-500">
              Score: {(data.huggingface.confidence * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        {/* TextBlob */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <h4 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-4">TextBlob Lexicon</h4>
          <div className="flex flex-col gap-1">
            <span className="text-lg font-medium text-zinc-200 capitalize">
              {data.textblob.sentiment.toLowerCase()}
            </span>
            <span className="text-sm text-zinc-500">
              Polarity: {data.textblob.polarity.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
