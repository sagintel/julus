import { useState } from 'react';
import { FormProvider } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import { usePersistedForm } from './hooks/usePersistedForm';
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
import { ChevronLeft, ChevronRight, Save } from 'lucide-react';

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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <SuccessScreen />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[700px]">
        <div className="w-full md:w-1/3 bg-primary-900 p-8 text-white flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-black mb-4">LoanFlow</h1>
            <p className="text-primary-200 text-sm leading-relaxed">
              Experience the future of lending. Complete your application in minutes and get instant pre-approval.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center">
                <Save className="text-primary-300" size={20} />
              </div>
              <div>
                <p className="text-xs text-primary-400 font-bold uppercase tracking-wider">Progress Saved</p>
                <p className="text-sm">Auto-saves as you type</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col">
          <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} />

          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CurrentStepComponent />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex justify-between mt-12 pt-8 border-t">
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-gray-500 hover:bg-gray-100 disabled:opacity-0 transition-all"
                >
                  <ChevronLeft size={20} /> Previous
                </button>

                {currentStep === STEPS.length - 1 ? (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-10 py-3 rounded-xl font-bold bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/30 transition-all disabled:opacity-70"
                  >
                    {isSubmitting ? 'Submitting...' : 'Complete Application'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2 px-10 py-3 rounded-xl font-bold bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/30 transition-all"
                  >
                    Continue <ChevronRight size={20} />
                  </button>
                )}
              </div>
            </form>
          </FormProvider>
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
