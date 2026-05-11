import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';
import { ShieldCheck, ShieldAlert, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const Step4IDVerification: React.FC = () => {
  const { register, watch, formState: { errors } } = useFormContext<FullFormData>();
  const [verifying, setVerifying] = useState<'none' | 'pending' | 'success' | 'error'>('none');

  const pan = watch('idVerification.panNumber');
  const aadhaar = watch('idVerification.aadhaarNumber');

  const handleVerify = () => {
    if (pan && aadhaar && !errors.idVerification) {
      setVerifying('pending');
      setTimeout(() => {
        setVerifying('success');
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">ID Verification</h2>
        <p className="text-gray-500 mt-1">We need to verify your identity</p>
      </div>

      <div className="space-y-4 max-w-md mx-auto">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">PAN Number</label>
          <input
            {...register('idVerification.panNumber')}
            placeholder="ABCDE1234F"
            className="w-full px-4 py-2 border rounded-lg uppercase outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.idVerification?.panNumber && <p className="text-red-500 text-xs">{errors.idVerification.panNumber.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Aadhaar Number</label>
          <input
            {...register('idVerification.aadhaarNumber')}
            placeholder="123456789012"
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.idVerification?.aadhaarNumber && <p className="text-red-500 text-xs">{errors.idVerification.aadhaarNumber.message}</p>}
        </div>

        <button
          type="button"
          onClick={handleVerify}
          disabled={verifying === 'pending' || verifying === 'success'}
          className={cn(
            "w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all",
            verifying === 'success' ? "bg-green-100 text-green-700 cursor-default" : "bg-primary-600 text-white hover:bg-primary-700"
          )}
        >
          {verifying === 'pending' && <Loader2 className="animate-spin" size={20} />}
          {verifying === 'success' && <ShieldCheck size={20} />}
          {verifying === 'error' && <ShieldAlert size={20} />}
          {verifying === 'none' && "Verify Identity"}
          {verifying === 'pending' && "Verifying..."}
          {verifying === 'success' && "Identity Verified"}
        </button>
      </div>
    </div>
  );
};
