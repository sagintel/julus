import React from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const Step10Summary: React.FC = () => {
  const { watch } = useFormContext<FullFormData>();
  const data = watch();

  const income = data.loanType === 'Business'
    ? (data.employment as any).annualTurnover / 12
    : (data.employment as any).monthlyIncome;

  const isEligible = income > 20000;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Application Summary</h2>
        <p className="text-gray-500 mt-1">Review your details before final submission</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Section title="Loan Details">
            <Row label="Type" value={data.loanType} />
            <Row label="Amount" value={`₹${data.loanCustomization?.loanAmount?.toLocaleString()}`} />
            <Row label="Tenure" value={`${data.loanCustomization?.tenureMonths} months`} />
          </Section>

          <Section title="Personal Info">
            <Row label="Name" value={`${data.personalDetails?.firstName} ${data.personalDetails?.lastName}`} />
            <Row label="Email" value={data.personalDetails?.email} />
            <Row label="Phone" value={data.personalDetails?.phone} />
          </Section>

          <Section title="Employment Info">
            {data.loanType === 'Business' ? (
              <>
                <Row label="Business" value={(data.employment as any).businessName} />
                <Row label="Annual Turnover" value={(data.employment as any).annualTurnover} />
              </>
            ) : (
              <>
                <Row label="Employer" value={(data.employment as any).employerName} />
                <Row label="Monthly Income" value={(data.employment as any).monthlyIncome} />
                {data.loanType === 'Home' && <Row label="Property Value" value={(data.employment as any).propertyValue} />}
              </>
            )}
          </Section>
        </div>

        <div className="space-y-4">
          <div className={`p-6 rounded-2xl border-2 ${isEligible ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
            <div className="flex items-center gap-3 mb-4">
              {isEligible ? (
                <CheckCircle2 className="text-green-600" size={32} />
              ) : (
                <AlertCircle className="text-orange-600" size={32} />
              )}
              <h3 className="text-xl font-bold text-gray-900">Pre-approval Status</h3>
            </div>

            {isEligible ? (
              <div className="space-y-2">
                <p className="text-green-800 font-medium">Good News! You are likely eligible for this loan.</p>
                <p className="text-sm text-green-700">Based on your income and credit profile, we can offer you competitive interest rates starting from 10.5% p.a.</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-orange-800 font-medium">Additional Review Required</p>
                <p className="text-sm text-orange-700">Your current income level may require a co-applicant or additional collateral for approval.</p>
              </div>
            )}
          </div>

          <Section title="Identification">
            <Row label="PAN" value={data.idVerification?.panNumber} />
            <Row label="Aadhaar" value={data.idVerification?.aadhaarNumber?.replace(/.(?=.{4})/g, '*')} />
          </Section>

          <div className="p-4 border rounded-xl bg-white">
            <h4 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">E-Signature</h4>
            {data.signature?.signature && <img src={data.signature.signature} alt="Signature" className="h-20 object-contain mx-auto" />}
          </div>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="p-4 border rounded-xl bg-white shadow-sm">
    <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">{title}</h4>
    <div className="space-y-3">{children}</div>
  </div>
);

const Row = ({ label, value }: { label: string, value: string | number }) => (
  <div className="flex justify-between text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="font-semibold text-gray-900">{value}</span>
  </div>
);
