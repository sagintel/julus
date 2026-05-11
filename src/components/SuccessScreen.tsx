import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const SuccessScreen: React.FC = () => {
  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#0ea5e9', '#0284c7', '#0369a1']
    });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', bounce: 0.5, duration: 0.8 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8"
      >
        <CheckCircle size={48} className="text-green-600" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-3xl font-black text-gray-900 mb-4">Application Submitted!</h2>
        <p className="text-gray-600 max-w-md mx-auto mb-10">
          Your loan application has been successfully submitted and is currently being processed. Our representative will contact you within 24-48 hours.
        </p>

        <div className="bg-white p-6 rounded-2xl border shadow-sm max-w-sm mx-auto mb-12">
          <p className="text-sm font-medium text-gray-500 mb-1">Application ID</p>
          <p className="text-xl font-bold text-primary-600 tracking-widest uppercase">
            LN-{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 text-primary-600 font-bold hover:gap-3 transition-all"
        >
          Back to Dashboard <ArrowRight size={20} />
        </button>
      </motion.div>
    </div>
  );
};
