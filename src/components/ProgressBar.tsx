import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  const progress = (currentStep / (totalSteps - 1)) * 100;

  return (
    <div className="w-full mb-8">
      <div className="relative flex justify-between">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
        <motion.div
          className="absolute top-1/2 left-0 h-0.5 bg-primary-600 -translate-y-1/2 z-0"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />

        {Array.from({ length: totalSteps }).map((_, index) => {
          const isCompleted = currentStep > index;
          const isCurrent = currentStep === index;

          return (
            <div
              key={index}
              className={cn(
                "relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors duration-300",
                isCompleted ? "bg-primary-600 border-primary-600" :
                isCurrent ? "bg-white border-primary-600" : "bg-white border-gray-300"
              )}
            >
              {isCompleted ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <span className={cn(
                  "text-sm font-medium",
                  isCurrent ? "text-primary-600" : "text-gray-500"
                )}>
                  {index + 1}
                </span>
              )}
              {isCurrent && (
                <motion.div
                  className="absolute -inset-1 rounded-full border-2 border-primary-600/30"
                  layoutId="active-step-glow"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
