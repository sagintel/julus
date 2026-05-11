import { z } from 'zod';

export const loanTypes = ['Personal', 'Home', 'Business'] as const;
export type LoanType = (typeof loanTypes)[number];

export const personalDetailsSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[0-9]{10}$/, 'Invalid phone number (10 digits)'),
  dob: z.string().refine((date) => {
    if (!date) return false;
    const age = (new Date().getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return age >= 18;
  }, 'Must be at least 18 years old'),
});

export const addressSchema = z.object({
  addressLine1: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().regex(/^[0-9]{6}$/, 'Invalid ZIP code (6 digits)'),
});

export const idVerificationSchema = z.object({
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format'),
  aadhaarNumber: z.string().regex(/^[0-9]{12}$/, 'Invalid Aadhaar (12 digits)'),
});

const personalEmploymentSchema = z.object({
  loanType: z.literal('Personal'),
  employerName: z.string().min(2, 'Employer name is required'),
  monthlyIncome: z.number().min(10000, 'Minimum monthly income is 10,000'),
  yearsInJob: z.number().min(0),
});

const homeEmploymentSchema = z.object({
  loanType: z.literal('Home'),
  employerName: z.string().min(2, 'Employer name is required'),
  monthlyIncome: z.number().min(25000, 'Minimum monthly income for Home loan is 25,000'),
  propertyValue: z.number().min(500000, 'Minimum property value is 5,00,000'),
  yearsInJob: z.number().min(0),
});

const businessEmploymentSchema = z.object({
  loanType: z.literal('Business'),
  businessName: z.string().min(2, 'Business name is required'),
  annualTurnover: z.number().min(1000000, 'Minimum annual turnover is 10,00,000'),
  yearsInBusiness: z.number().min(2, 'Minimum 2 years in business required'),
});

export const employmentSchema = z.discriminatedUnion('loanType', [
  personalEmploymentSchema,
  homeEmploymentSchema,
  businessEmploymentSchema,
]);

export const financialSchema = z.object({
  existingEmi: z.number().min(0).default(0),
  accountNumber: z.string().min(10, 'Invalid account number'),
  ifscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code'),
});

export const loanCustomizationSchema = z.object({
  loanAmount: z.number().min(50000, 'Minimum loan amount is 50,000'),
  tenureMonths: z.number().min(12).max(360),
});

export const documentUploadSchema = z.object({
  panCard: z.any().optional(),
  aadhaarCard: z.any().optional(),
  incomeProof: z.any().optional(),
});

export const signatureSchema = z.object({
  signature: z.string().optional(),
});

export const fullFormSchema = z.object({
  loanType: z.enum(loanTypes),
  personalDetails: personalDetailsSchema,
  address: addressSchema,
  idVerification: idVerificationSchema,
  employment: employmentSchema,
  financials: financialSchema,
  loanCustomization: loanCustomizationSchema,
  documents: documentUploadSchema,
  signature: signatureSchema,
}).superRefine((data, ctx) => {
  const income = data.loanType === 'Business'
    ? (data.employment as z.infer<typeof businessEmploymentSchema>).annualTurnover / 12
    : (data.employment as z.infer<typeof personalEmploymentSchema> | z.infer<typeof homeEmploymentSchema>).monthlyIncome;

  if (income && data.loanCustomization?.loanAmount > income * 60) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: `Max loan amount based on your income is ₹${(income * 60).toLocaleString()}`,
      path: ['loanCustomization', 'loanAmount'],
    });
  }
});

export type FullFormData = z.infer<typeof fullFormSchema>;
