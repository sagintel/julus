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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Step1LoanType: React.FC = () => {
  const { watch, setValue } = useFormContext<FullFormData>();
  const selectedType = watch('loanType');

  const selectType = (type: typeof loanTypes[number]) => {
    setValue('loanType', type);
    if (type === 'Business') {
      setValue('employment', { loanType: 'Business', businessName: '', annualTurnover: 0, yearsInBusiness: 0 });
    } else if (type === 'Home') {
      setValue('employment', { loanType: 'Home', employerName: '', monthlyIncome: 0, propertyValue: 0, yearsInJob: 0 });
    } else {
      setValue('employment', { loanType: 'Personal', employerName: '', monthlyIncome: 0, yearsInJob: 0 });
    }
  };

  return (
    <div className="space-y-10">
      <div className="text-left">
        <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Select Loan Type</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium">Choose the financial solution that matches your goals.</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-3 gap-6"
      >
        {loanTypes.map((type) => {
          const Icon = iconMap[type];
          const isSelected = selectedType === type;

          return (
            <motion.div
              key={type}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative cursor-pointer rounded-[2rem] border-2 p-8 flex flex-col items-center gap-6 transition-all duration-300",
                isSelected
                  ? "border-primary-500 bg-primary-50/50 dark:bg-primary-900/20 shadow-[0_20px_40px_rgba(14,165,233,0.1)]"
                  : "border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 bg-white dark:bg-slate-900"
              )}
              onClick={() => selectType(type)}
            >
              <div className={cn(
                "p-5 rounded-[1.5rem] transition-all duration-500",
                isSelected
                  ? "bg-primary-600 text-white scale-110 shadow-lg shadow-primary-600/30"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
              )}>
                <Icon size={32} strokeWidth={2.5} />
              </div>
              <div className="text-center">
                <h3 className="font-black text-xl text-slate-900 dark:text-white">{type}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-semibold">
                  {type === 'Personal' && 'Flexible funds'}
                  {type === 'Home' && 'Build your future'}
                  {type === 'Business' && 'Scale your vision'}
                </p>
              </div>
              {isSelected && (
                <motion.div
                  layoutId="selected-indicator"
                  className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center border-4 border-white dark:border-slate-900 shadow-lg"
                >
                  <div className="w-2 h-2 bg-white rounded-full" />
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
