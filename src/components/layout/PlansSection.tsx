'use client';
import { motion } from 'framer-motion';

const plans = [
  {
    pill: 'FREE FOREVER',
    price: '₹0',
    desc: 'Get publicly humiliated.\nIt\'s character building.',
    featured: false,
    features: [
      { yes: true,  text: 'Brutal AI roast' },
      { yes: true,  text: 'Score out of 10' },
      { yes: true,  text: 'Key weaknesses' },
      { yes: false, text: 'ATS-optimized rewrite' },
      { yes: false, text: 'Email delivery' },
      { yes: false, text: 'PDF download' },
    ],
  },
  {
    pill: 'PREMIUM · GET HIRED',
    price: '₹499',
    desc: 'Full rewrite + email delivery.\nActually get interviews.',
    featured: true,
    features: [
      { yes: true, text: 'Everything in Free' },
      { yes: true, text: 'ATS-optimized rewrite' },
      { yes: true, text: 'Email via Resend' },
      { yes: true, text: 'Download as PDF' },
      { yes: true, text: 'Priority support' },
    ],
  },
];

export function PlansSection() {
  return (
    <section className="max-w-2xl mx-auto px-6 mb-16">
      <p className="text-center font-mono text-[10px] tracking-[3px] text-ash-400 uppercase mb-5">
        Choose Your Pain Level
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {plans.map((p, i) => (
          <motion.div
            key={p.price}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className={`rounded-2xl p-6 border transition-all duration-200 hover:-translate-y-1 ${
              p.featured
                ? 'bg-ash-800 border-fire/40 bg-fire/[0.04]'
                : 'bg-ash-800 border-white/[0.07]'
            }`}
          >
            <div className="badge-fire mb-4 inline-block">{p.pill}</div>
            <div className="text-4xl font-display font-black text-ash-50 mb-1">{p.price}</div>
            <div className="font-mono text-xs text-ash-200 mb-5 whitespace-pre-line leading-relaxed">
              {p.desc}
            </div>
            <ul className="space-y-2">
              {p.features.map((f) => (
                <li key={f.text} className="flex items-center gap-2 font-mono text-[13px]">
                  <span className={f.yes ? 'text-green' : 'text-ash-400'}>
                    {f.yes ? '✓' : '—'}
                  </span>
                  <span className={f.yes ? 'text-ash-200' : 'text-ash-400'}>{f.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
