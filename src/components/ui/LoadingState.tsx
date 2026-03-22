'use client';

import { useEffect, useState } from 'react';

const messages = [
  'Reading your resume... cringing internally...',
  'Finding every embarrassing bullet point...',
  'Consulting the Hall of Resume Shame...',
  'Asking Claude to be extra brutal...',
  'Preparing the verbal destruction...',
  'Almost done roasting...',
];

export function LoadingState() {
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setMsgIdx((i) => (i + 1) % messages.length), 2800);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="max-w-2xl mx-auto px-6 py-28 text-center">
      {/* Flame bars */}
      <div className="flex justify-center items-end gap-1.5 h-14 mb-8">
        {[24, 38, 52, 38, 24].map((h, i) => (
          <div
            key={i}
            className="w-1.5 rounded-full bg-fire"
            style={{
              height: h,
              animation: `firebar 0.9s ease-in-out ${i * 0.12}s infinite`,
            }}
          />
        ))}
      </div>

      <h2 className="text-2xl font-display font-bold mb-3">Analyzing your resume...</h2>
      <p className="font-mono text-[13px] text-ash-200 transition-all duration-500">
        {messages[msgIdx]}
      </p>

      <style jsx>{`
        @keyframes firebar {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50%       { transform: scaleY(0.5); opacity: 0.5; }
        }
      `}</style>
    </section>
  );
}
