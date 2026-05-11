import React from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';

export const Step6Financials: React.FC = () => {
  const { register, formState: { errors } } = useFormContext<FullFormData>();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Financial Information</h2>
        <p className="text-gray-500 mt-1">Help us understand your financial commitments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Existing Monthly EMIs (₹)</label>
          <input
            type="number"
            {...register('financials.existingEmi', { valueAsNumber: true })}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="0"
          />
          {errors.financials?.existingEmi && <p className="text-red-500 text-xs">{errors.financials.existingEmi.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Primary Bank Account Number</label>
          <input
            {...register('financials.accountNumber')}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="1234567890"
          />
          {errors.financials?.accountNumber && <p className="text-red-500 text-xs">{errors.financials.accountNumber.message}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">IFSC Code</label>
          <input
            {...register('financials.ifscCode')}
            className="w-full px-4 py-2 border rounded-lg uppercase outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="HDFC0001234"
          />
          {errors.financials?.ifscCode && <p className="text-red-500 text-xs">{errors.financials.ifscCode.message}</p>}
        </div>
      </div>
    </div>
  );
};
