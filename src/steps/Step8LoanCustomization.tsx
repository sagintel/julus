import React from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';

export const Step8LoanCustomization: React.FC = () => {
  const { register, watch, formState: { errors } } = useFormContext<FullFormData>();

  const amount = watch('loanCustomization.loanAmount') || 50000;
  const tenure = watch('loanCustomization.tenureMonths') || 12;

  const r = 0.01;
  const n = tenure;
  const emi = Math.round((amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Customize your loan</h2>
        <p className="text-gray-500 mt-1">Adjust the amount and tenure to fit your budget</p>
      </div>

      <div className="space-y-8 max-w-lg mx-auto">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700" htmlFor="loan-amount">Loan Amount</label>
            <span className="text-lg font-bold text-primary-600">₹{amount.toLocaleString()}</span>
          </div>
          <input
            id="loan-amount"
            type="range"
            min="50000"
            max="5000000"
            step="10000"
            {...register('loanCustomization.loanAmount', { valueAsNumber: true })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>₹50,000</span>
            <span>₹50,00,000</span>
          </div>
          {errors.loanCustomization?.loanAmount && <p className="text-red-500 text-xs">{errors.loanCustomization.loanAmount.message}</p>}
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700" htmlFor="tenure">Tenure (Months)</label>
            <span className="text-lg font-bold text-primary-600">{tenure} months</span>
          </div>
          <input
            id="tenure"
            type="range"
            min="12"
            max="360"
            step="12"
            {...register('loanCustomization.tenureMonths', { valueAsNumber: true })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
          />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>1 year</span>
            <span>30 years</span>
          </div>
          {errors.loanCustomization?.tenureMonths && <p className="text-red-500 text-xs">{errors.loanCustomization.tenureMonths.message}</p>}
        </div>

        <div className="p-6 bg-primary-50 rounded-2xl border border-primary-100 flex flex-col items-center">
          <span className="text-sm text-primary-700 font-medium mb-1">Estimated Monthly EMI</span>
          <span className="text-4xl font-black text-primary-900">₹{emi.toLocaleString()}</span>
          <span className="text-xs text-primary-600 mt-2 italic">*Calculated at 12% p.a. fixed interest</span>
        </div>
      </div>
    </div>
  );
};
