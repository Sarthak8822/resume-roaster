'use client';
import { motion } from 'framer-motion';

const stats = [
  { num: '12K+', label: 'RESUMES ROASTED' },
  { num: '94%',  label: 'IMPROVEMENT RATE' },
  { num: '₹0',   label: 'TO GET ROASTED' },
];

export function HeroSection() {
  return (
    <section className="text-center px-6 pt-20 pb-14 max-w-4xl mx-auto">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[2px] text-fire-light border border-fire/30 bg-fire/[0.06] px-4 py-2 rounded-full mb-8"
      >
        <span className="w-1.5 h-1.5 bg-fire rounded-full animate-pulse2" />
        AI RESUME ROASTER · POWERED BY CLAUDE
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-[clamp(44px,8vw,82px)] font-display font-black leading-none tracking-[-3px] mb-6"
      >
        Your Resume<br />
        Will Be{' '}
        <span
          className="text-fire inline-block"
          style={{ animation: 'flicker 4s ease-in-out infinite' }}
        >
          Destroyed.
        </span>
      </motion.h1>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="font-mono text-[17px] text-ash-200 max-w-xl mx-auto leading-relaxed mb-12"
      >
        Upload your resume. Get brutally honest AI feedback that your friends were too polite to give.
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-12 flex-wrap"
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-display font-black text-ash-50">
              {s.num.replace(/[0-9K%₹+]+/, (m) => `${m}`).split('').map((c, i) =>
                /[0-9K%₹+]/.test(c) ? (
                  <span key={i} className="text-fire">{c}</span>
                ) : c
              )}
            </div>
            <div className="font-mono text-[10px] tracking-[2px] text-ash-400 mt-1">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
