import { useFormContext } from 'react-hook-form';
import { type FullFormData, loanTypes } from '../schemas/formSchema';
import { motion } from 'framer-motion';
import { User, Home, Briefcase } from 'lucide-react';
import { cn } from '../lib/utils';

const iconMap = {
  Personal: User,
  Home: Home,
  Business: Briefcase,
};

export const Step1LoanType: React.FC = () => {
  const { watch, setValue } = useFormContext<FullFormData>();
  const selectedType = watch('loanType');

  const selectType = (type: typeof loanTypes[number]) => {
    setValue('loanType', type);
    // Initialize employment based on type
    if (type === 'Business') {
      setValue('employment', { loanType: 'Business', businessName: '', annualTurnover: 0, yearsInBusiness: 0 });
    } else if (type === 'Home') {
      setValue('employment', { loanType: 'Home', employerName: '', monthlyIncome: 0, propertyValue: 0, yearsInJob: 0 });
    } else {
      setValue('employment', { loanType: 'Personal', employerName: '', monthlyIncome: 0, yearsInJob: 0 });
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Choose your loan type</h2>
        <p className="text-gray-500 mt-1">Select the option that best fits your needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {loanTypes.map((type) => {
          const Icon = iconMap[type];
          const isSelected = selectedType === type;

          return (
            <motion.div
              key={type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "cursor-pointer rounded-xl border-2 p-6 flex flex-col items-center gap-4 transition-all",
                isSelected
                  ? "border-primary-600 bg-primary-50 ring-1 ring-primary-600"
                  : "border-gray-200 hover:border-primary-200"
              )}
              onClick={() => selectType(type)}
            >
              <div className={cn(
                "p-3 rounded-full",
                isSelected ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-500"
              )}>
                <Icon size={24} />
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg">{type} Loan</h3>
                <p className="text-sm text-gray-500">
                  {type === 'Personal' && 'For personal expenses'}
                  {type === 'Home' && 'Buy your dream home'}
                  {type === 'Business' && 'Grow your business'}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
