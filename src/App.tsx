import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import { usePersistedForm } from './hooks/usePersistedForm';
import { useTheme } from './hooks/useTheme';
import { fullFormSchema, type FullFormData } from './schemas/formSchema';
import { ProgressBar } from './components/ProgressBar';
import { SuccessScreen } from './components/SuccessScreen';
import { Step1LoanType } from './steps/Step1LoanType';
import { Step2PersonalDetails } from './steps/Step2PersonalDetails';
import { Step3Address } from './steps/Step3Address';
import { Step4IDVerification } from './steps/Step4IDVerification';
import { Step5Employment } from './steps/Step5Employment';
import { Step6Financials } from './steps/Step6Financials';
import { Step7Documents } from './steps/Step7Documents';
import { Step8LoanCustomization } from './steps/Step8LoanCustomization';
import { Step9Signature } from './steps/Step9Signature';
import { Step10Summary } from './steps/Step10Summary';
import { ChevronLeft, ChevronRight, Save, Moon, Sun, Sparkles } from 'lucide-react';

const STEPS = [
  Step1LoanType,
  Step2PersonalDetails,
  Step3Address,
  Step4IDVerification,
  Step5Employment,
  Step6Financials,
  Step7Documents,
  Step8LoanCustomization,
  Step9Signature,
  Step10Summary,
];

const STORAGE_KEY = 'loan_application_data';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const methods = usePersistedForm<FullFormData>(STORAGE_KEY, fullFormSchema, {
    loanType: 'Personal',
    personalDetails: { firstName: '', lastName: '', email: '', phone: '', dob: '' },
    address: { addressLine1: '', city: '', state: '', zipCode: '' },
    idVerification: { panNumber: '', aadhaarNumber: '' },
    employment: { loanType: 'Personal', employerName: '', monthlyIncome: 0, yearsInJob: 0 },
    financials: { existingEmi: 0, accountNumber: '', ifscCode: '' },
    loanCustomization: { loanAmount: 100000, tenureMonths: 24 },
    documents: { panCard: null, aadhaarCard: null, incomeProof: null },
    signature: { signature: '' },
  } as any);

  const { handleSubmit, trigger, formState: { isSubmitting } } = methods;

  const nextStep = async () => {
    const fields = getFieldsForStep(currentStep);
    const isValid = await trigger(fields as any);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const onSubmit = async (data: FullFormData) => {
    console.log('Submitting application:', data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    localStorage.removeItem(STORAGE_KEY);
    setIsSubmitted(true);
  };

   const CurrentStepComponent = STEPS[currentStep];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="noise-overlay" />
        <div className="gradient-mesh" />
        <div className="w-full max-w-4xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-3xl rounded-[3rem] shadow-2xl p-8 md:p-12 border border-white/20 dark:border-slate-800/20">
          <SuccessScreen />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 md:p-8 transition-colors duration-500 font-sans relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="gradient-mesh" />

      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-400 dark:bg-primary-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-400 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-400 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="w-full max-w-6xl glass-card overflow-hidden flex flex-col relative z-10">
        <div className="flex flex-col md:flex-row w-full min-h-full">
          {/* Sidebar */}
          <div className="w-full md:w-[35%] bg-primary-600 dark:bg-slate-950 p-8 md:p-10 text-white flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10 dark:border-slate-800/50">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-400/20 rounded-full -ml-32 -mb-32 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
                    <Sparkles size={24} className="text-white" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-black tracking-tighter italic shimmer-text">LoanFlow</h1>
                </div>
                <button
                  onClick={toggleTheme}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/10 active:scale-90"
                  aria-label="Toggle theme"
                  type="button"
                >
                  {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
              </div>

              <div className="space-y-10">
                <div>
                  <h2 className="text-3xl md:text-5xl font-black leading-[1.1] mb-6 tracking-tight">Financial Freedom Starts Here.</h2>
                  <p className="text-primary-100/70 text-base md:text-lg leading-relaxed font-medium">
                    Experience the future of lending with our AI-driven portal.
                  </p>
                </div>

                <div className="hidden md:block space-y-6">
                  <div className="flex items-center gap-5 group">
                    <div className="w-14 h-14 rounded-[1.25rem] bg-white/10 flex items-center justify-center border border-white/10">
                      <Save className="text-primary-200" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] text-primary-200 font-black uppercase tracking-[0.3em] mb-0.5">Persistence Engine</p>
                      <p className="text-sm font-bold opacity-90">Progress Saved in Real-time</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden md:block relative z-10 pt-12 mt-auto">
               <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl">
                  <p className="text-sm italic opacity-80 font-medium leading-relaxed">
                    "This is the benchmark for digital banking. The fluidity and design are unmatched."
                  </p>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="w-8 h-8 rounded-full bg-primary-400 shadow-lg" />
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest">Sarah Jenkins</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="w-full md:w-[65%] p-6 md:p-16 flex flex-col bg-white/40 dark:bg-slate-900/40 transition-colors duration-500">
            <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} />

            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col mt-8 md:mt-12">
                <div className="flex-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
                      transition={{ type: 'spring', damping: 30, stiffness: 200 }}
                    >
                      <CurrentStepComponent />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="flex flex-col sm:flex-row justify-between mt-12 md:mt-16 pt-8 md:pt-10 border-t border-slate-200/50 dark:border-slate-800/50 gap-4">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-black text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-0 transition-all active:scale-95 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 order-2 sm:order-1"
                  >
                    <ChevronLeft size={20} /> Back
                  </button>

                  <div className="flex items-center gap-4 order-1 sm:order-2">
                  {currentStep === STEPS.length - 1 ? (
                    <button
                      key="submit-button"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto group relative flex items-center justify-center gap-3 px-12 py-5 rounded-2xl font-black bg-primary-600 text-white hover:bg-primary-500 shadow-2xl shadow-primary-500/40 hover:-translate-y-1 transition-all active:scale-95 disabled:opacity-70 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                      <span>{isSubmitting ? 'Securing...' : 'Final Submission'}</span>
                      <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <button
                      key="next-button"
                      type="button"
                      onClick={nextStep}
                      className="w-full sm:w-auto group relative flex items-center justify-center gap-3 px-12 py-5 rounded-2xl font-black bg-primary-600 text-white hover:bg-primary-500 shadow-2xl shadow-primary-500/40 hover:-translate-y-1 transition-all active:scale-95 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                      <span>Next Step</span>
                      <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                  </div>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

function getFieldsForStep(step: number): string[] {
  switch (step) {
    case 0: return ['loanType'];
    case 1: return ['personalDetails'];
    case 2: return ['address'];
    case 3: return ['idVerification'];
    case 4: return ['employment'];
    case 5: return ['financials'];
    case 6: return ['documents'];
    case 7: return ['loanCustomization'];
    case 8: return ['signature'];
    default: return [];
  }
}
