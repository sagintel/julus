import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';
import { ShieldCheck, ShieldAlert, Loader2, Fingerprint } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

export const Step4IDVerification: React.FC = () => {
  const { register, watch, formState: { errors } } = useFormContext<FullFormData>();
  const [verifying, setVerifying] = useState<'none' | 'pending' | 'success' | 'error'>('none');

  const pan = watch('idVerification.panNumber');
  const aadhaar = watch('idVerification.aadhaarNumber');

  const handleVerify = () => {
    if (!pan || !aadhaar) return;
    setVerifying('pending');
    setTimeout(() => {
      setVerifying('success');
    }, 1000);
  };

  return (
    <div className="space-y-10">
      <div className="text-left">
        <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Identity Verification</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium">Verify your government-issued credentials securely.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto space-y-10 bg-slate-50/50 dark:bg-slate-800/30 p-8 md:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800"
      >
        <div className="flex justify-center">
            <div className="p-6 bg-primary-100 dark:bg-primary-900/30 rounded-[2rem] text-primary-600">
                <Fingerprint size={48} strokeWidth={1.5} />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest pl-1">PAN Number</label>
            <input
                {...register('idVerification.panNumber')}
                placeholder="ABCDE1234F"
                className="w-full px-6 py-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-[1.25rem] focus:border-primary-500 outline-none transition-all dark:text-white font-bold tracking-widest uppercase placeholder:font-normal placeholder:tracking-normal"
            />
            {errors.idVerification?.panNumber && <p className="text-red-500 text-xs font-bold pl-2">{errors.idVerification.panNumber.message}</p>}
            </div>

            <div className="space-y-3">
            <label className="text-sm font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest pl-1">Aadhaar Number</label>
            <input
                {...register('idVerification.aadhaarNumber')}
                placeholder="1234 5678 9012"
                className="w-full px-6 py-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-[1.25rem] focus:border-primary-500 outline-none transition-all dark:text-white font-bold tracking-[0.2em] placeholder:font-normal placeholder:tracking-normal"
            />
            {errors.idVerification?.aadhaarNumber && <p className="text-red-500 text-xs font-bold pl-2">{errors.idVerification.aadhaarNumber.message}</p>}
            </div>
        </div>

        <button
          type="button"
          onClick={handleVerify}
          className={cn(
            "w-full py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50",
            verifying === 'success'
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-slate-900 text-white dark:bg-primary-600 hover:bg-slate-800 dark:hover:bg-primary-700 shadow-xl"
          )}
        >
          {verifying === 'pending' && <Loader2 className="animate-spin" size={24} />}
          {verifying === 'success' && <ShieldCheck size={24} />}
          {verifying === 'error' && <ShieldAlert size={24} />}
          {verifying === 'none' && "Verify Credentials"}
          {verifying === 'pending' && "Verifying Security..."}
          {verifying === 'success' && "Identity Secured"}
        </button>
      </motion.div>
    </div>
  );
};
