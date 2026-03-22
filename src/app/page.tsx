'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/layout/HeroSection';
import { PlansSection } from '@/components/layout/PlansSection';
import { UploadSection } from '@/components/ui/UploadSection';
import { LoadingState } from '@/components/ui/LoadingState';
import { ResultsSection } from '@/components/ui/ResultsSection';
import { PaymentModal } from '@/components/ui/PaymentModal';
import { Footer } from '@/components/layout/Footer';
import { uploadAndRoast } from '@/lib/api';
import type { RoastResponse, AppStep } from '@/types';

export default function Home() {
  const [step, setStep] = useState<AppStep>('upload');
  const [result, setResult] = useState<RoastResponse | null>(null);
  const [showModal, setShowModal] = useState(false);

  async function handleRoast(file: File) {
    setStep('loading');
    try {
      const data = await uploadAndRoast(file);
      setResult(data);
      setStep('results');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      toast.error(msg);
      setStep('upload');
    }
  }

  function handleRestart() {
    setResult(null);
    setStep('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="noise min-h-screen relative">
      {/* Ambient glow top */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,69,0,0.1) 0%, transparent 70%)', zIndex: 0 }}
      />

      <Navbar />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <HeroSection />
              <PlansSection />
              <div className="border-t border-white/[0.06] max-w-2xl mx-auto my-14" />
              <UploadSection onRoast={handleRoast} />
            </motion.div>
          )}

          {step === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <LoadingState />
            </motion.div>
          )}

          {step === 'results' && result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ResultsSection
                result={result}
                onRestart={handleRestart}
                onUpgrade={() => setShowModal(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      <PaymentModal
        open={showModal}
        onClose={() => setShowModal(false)}
        sessionId={result?.sessionId ?? ''}
      />
    </div>
  );
}
