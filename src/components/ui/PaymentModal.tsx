'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { X, Lock, Zap } from 'lucide-react';
import { createOrder, verifyPayment } from '@/lib/api';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay: any;
  }
}

interface Props {
  open: boolean;
  onClose: () => void;
  sessionId: string;
}

export function PaymentModal({ open, onClose, sessionId }: Props) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  async function handlePay() {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      // Step 1: Create Razorpay order via Java payment-service
      const order = await createOrder(sessionId, email);

      // Step 2: Open Razorpay checkout
      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'RoastMyCV',
        description: 'ATS-Optimized Resume Rewrite',
        order_id: order.orderId,
        prefill: { email },
        theme: { color: '#FF4500' },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            // Step 3: Verify payment + trigger email delivery
            await verifyPayment({
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
              email,
              sessionId,
            });
            toast.success('Payment successful! Check your inbox in a few minutes 🎉');
            onClose();
          } catch {
            toast.error('Payment verified but delivery failed. Contact support.');
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.open();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Payment failed. Please try again.';
      toast.error(msg);
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 20 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="bg-ash-800 border border-fire/35 rounded-3xl p-9 max-w-md w-full relative"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-ash-400 hover:text-ash-50 transition-colors"
            >
              <X size={22} />
            </button>

            <h3 className="text-2xl font-display font-black mb-2">Get Your Rewritten Resume</h3>
            <p className="font-mono text-[13px] text-ash-200 mb-7 leading-relaxed">
              One-time ₹499 · ATS-optimized · Delivered to your email within minutes · Secured by Razorpay
            </p>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-ash-700 border border-white/[0.09] rounded-xl px-4 py-4 text-ash-50 font-mono text-[14px] mb-4 outline-none focus:border-fire/50 transition-colors placeholder:text-ash-400"
            />

            <motion.button
              whileHover={{ y: -2, boxShadow: '0 8px 28px rgba(255,69,0,0.45)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePay}
              disabled={loading}
              className="btn-fire w-full py-5 text-[17px] flex items-center justify-center gap-3"
            >
              {loading ? (
                'Opening checkout...'
              ) : (
                <>
                  <Zap size={18} /> Pay ₹499 — Get Rewritten Resume
                </>
              )}
            </motion.button>

            <div className="flex items-center justify-center gap-2 mt-4 font-mono text-[11px] text-ash-400">
              <Lock size={11} /> Secured by Razorpay · No card data stored
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
