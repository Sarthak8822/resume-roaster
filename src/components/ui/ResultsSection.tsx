'use client';

import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Twitter, Copy, Zap, RotateCcw } from 'lucide-react';
import type { RoastResponse } from '@/types';

interface Props {
  result: RoastResponse;
  onRestart: () => void;
  onUpgrade: () => void;
}

export function ResultsSection({ result, onRestart, onUpgrade }: Props) {
  const scoreColor =
    result.score <= 3 ? '#FF4500' : result.score <= 6 ? '#FFB800' : '#00C896';

  function handleTweet() {
    const preview = result.roast.substring(0, 110) + '...';
    const text = `🔥 My resume got roasted by AI and scored ${result.score}/10 💀\n\n"${preview}"\n\nDestroy yours at RoastMyCV 👇`;
    window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text), '_blank');
  }

  function handleCopy() {
    const text = `My Resume Roast — Score: ${result.score}/10\n\n${result.roast}\n\n— Roasted by RoastMyCV`;
    navigator.clipboard.writeText(text).then(() => toast.success('Copied to clipboard!'));
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8 flex-wrap gap-4"
      >
        <h2 className="text-3xl font-display font-black tracking-tight">🔥 Your Roast is Ready</h2>
        <div className="text-center">
          <p className="font-mono text-[10px] tracking-[2px] text-ash-400 mb-2">RESUME SCORE</p>
          <div
            className="w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center"
            style={{ borderColor: scoreColor, background: `${scoreColor}15` }}
          >
            <span className="text-2xl font-black leading-none" style={{ color: scoreColor }}>
              {result.score}
            </span>
            <span className="font-mono text-[9px] text-ash-400 tracking-widest">/10</span>
          </div>
        </div>
      </motion.div>

      {/* Roast card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl overflow-hidden border border-fire/35 bg-ash-800 mb-5"
      >
        <div className="flex items-center gap-3 px-6 py-4 bg-fire/[0.07] border-b border-fire/25">
          <span className="text-xl">💀</span>
          <span className="font-mono text-[12px] font-bold tracking-[1.5px] uppercase text-fire-light">
            The Roast
          </span>
        </div>
        <div className="px-7 py-6 font-mono text-[14px] leading-[1.9] text-ash-50 whitespace-pre-wrap">
          {result.roast}
        </div>
      </motion.div>

      {/* Suggestions card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-3xl overflow-hidden border border-green/30 bg-ash-800 mb-6"
      >
        <div className="flex items-center gap-3 px-6 py-4 bg-green/[0.06] border-b border-green/20">
          <span className="text-xl">✅</span>
          <span className="font-mono text-[12px] font-bold tracking-[1.5px] uppercase text-green">
            What You Should Fix
          </span>
        </div>
        <div className="px-7 py-6 font-mono text-[14px] leading-[1.9] text-ash-50 whitespace-pre-wrap">
          {result.suggestions}
        </div>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-3 mb-6"
      >
        {[
          { icon: <Twitter size={15} />, label: '𝕏 Tweet Roast', action: handleTweet, hover: 'hover:border-blue-500/50 hover:text-blue-400' },
          { icon: <Copy size={15} />,    label: 'Copy Roast',    action: handleCopy,  hover: 'hover:border-white/20 hover:text-ash-50' },
          { icon: <Zap size={15} />,     label: 'Get Rewrite',   action: onUpgrade,   hover: 'hover:border-fire/50 hover:text-fire-light' },
        ].map((b) => (
          <button
            key={b.label}
            onClick={b.action}
            className={`flex items-center justify-center gap-2 bg-ash-700 border border-white/[0.07] text-ash-200 font-mono text-[12px] py-3.5 rounded-xl transition-all ${b.hover}`}
          >
            {b.icon} {b.label}
          </button>
        ))}
      </motion.div>

      {/* Premium CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative rounded-3xl border border-fire/35 bg-ash-800 p-9 text-center overflow-hidden mb-5"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(255,69,0,0.1), transparent 60%)' }}
        />
        <h3 className="text-2xl font-display font-black mb-3 relative">
          Want a Resume That{' '}
          <span className="text-fire">Actually Gets Interviews?</span>
        </h3>
        <p className="font-mono text-[13px] text-ash-200 max-w-md mx-auto mb-7 leading-relaxed relative">
          Get a complete ATS-optimized rewrite delivered to your inbox. Our users report 3× more
          interview calls after upgrading.
        </p>
        <motion.button
          whileHover={{ y: -3, boxShadow: '0 10px 36px rgba(255,69,0,0.5)' }}
          whileTap={{ scale: 0.97 }}
          onClick={onUpgrade}
          className="btn-fire px-9 py-4 text-[17px] inline-flex items-center gap-3 relative"
        >
          <Zap size={18} /> Get Full Rewrite — ₹499
        </motion.button>
        <p className="font-mono text-[11px] text-ash-400 mt-4 relative">
          Secure payment via Razorpay · Email delivery via Resend.com
        </p>
      </motion.div>

      {/* Restart */}
      <button
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2 bg-transparent border border-white/[0.08] text-ash-200 font-mono text-[13px] py-4 rounded-2xl hover:border-white/20 hover:text-ash-50 transition-all"
      >
        <RotateCcw size={14} /> Roast Another Resume
      </button>
    </section>
  );
}
