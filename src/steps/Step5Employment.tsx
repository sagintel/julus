import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';

export const Step5Employment: React.FC = () => {
  const { register, watch, formState: { errors } } = useFormContext<FullFormData>();
  const loanType = watch('loanType');
  const empErrors = errors.employment as any;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {loanType === 'Business' ? 'Business Details' : 'Employment Details'}
        </h2>
        <p className="text-gray-500 mt-1">Tell us about your professional background</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loanType === 'Business' ? (
          <>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Business Name</label>
              <input
                {...register('employment.businessName')}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.businessName && <p className="text-red-500 text-xs">{empErrors.businessName.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Annual Turnover (₹)</label>
              <input
                type="number"
                {...register('employment.annualTurnover', { valueAsNumber: true })}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.annualTurnover && <p className="text-red-500 text-xs">{empErrors.annualTurnover.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Years in Business</label>
              <input
                type="number"
                {...register('employment.yearsInBusiness', { valueAsNumber: true })}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.yearsInBusiness && <p className="text-red-500 text-xs">{empErrors.yearsInBusiness.message}</p>}
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Employer Name</label>
              <input
                {...register('employment.employerName')}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.employerName && <p className="text-red-500 text-xs">{empErrors.employerName.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Monthly Income (₹)</label>
              <input
                type="number"
                {...register('employment.monthlyIncome', { valueAsNumber: true })}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.monthlyIncome && <p className="text-red-500 text-xs">{empErrors.monthlyIncome.message}</p>}
            </div>
            {loanType === 'Home' && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Property Value (₹)</label>
                <input
                  type="number"
                  {...register('employment.propertyValue', { valueAsNumber: true })}
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
                />
                {empErrors?.propertyValue && <p className="text-red-500 text-xs">{empErrors.propertyValue.message}</p>}
              </div>
            )}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Years in Current Job</label>
              <input
                type="number"
                {...register('employment.yearsInJob', { valueAsNumber: true })}
                className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
              />
              {empErrors?.yearsInJob && <p className="text-red-500 text-xs">{empErrors.yearsInJob.message}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
