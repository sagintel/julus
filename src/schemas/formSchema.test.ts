import { describe, it, expect } from 'vitest';
import { fullFormSchema } from './formSchema';

describe('formSchema', () => {
  it('should validate a valid personal loan application', () => {
    const validData = {
      loanType: 'Personal',
      personalDetails: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '9876543210',
        dob: '1990-01-01',
      },
      address: {
        addressLine1: '123 Tech St',
        city: 'Bangalore',
        state: 'Karnataka',
        zipCode: '560001',
      },
      idVerification: {
        panNumber: 'ABCDE1234F',
        aadhaarNumber: '123456789012',
      },
      employment: {
        loanType: 'Personal',
        employerName: 'Tech Corp',
        monthlyIncome: 75000,
        yearsInJob: 5,
      },
      financials: {
        existingEmi: 5000,
        accountNumber: '123456789012',
        ifscCode: 'HDFC0001234',
      },
      loanCustomization: {
        loanAmount: 500000,
        tenureMonths: 24,
      },
      documents: {
        panCard: null,
        aadhaarCard: null,
        incomeProof: null,
      },
      signature: {
        signature: 'data:image/png;base64,abc',
      },
    };

    const result = fullFormSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should fail if income is too low for loan amount', () => {
    const invalidData = {
      loanType: 'Personal',
      personalDetails: {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phone: '9876543210',
        dob: '1990-01-01',
      },
      address: {
        addressLine1: '123 Tech St',
        city: 'Bangalore',
        state: 'Karnataka',
        zipCode: '560001',
      },
      idVerification: {
        panNumber: 'ABCDE1234F',
        aadhaarNumber: '123456789012',
      },
      employment: {
        loanType: 'Personal',
        employerName: 'Tech Corp',
        monthlyIncome: 10000, // Very low income
        yearsInJob: 1,
      },
      financials: {
        existingEmi: 0,
        accountNumber: '123456789012',
        ifscCode: 'HDFC0001234',
      },
      loanCustomization: {
        loanAmount: 1000000, // High loan amount
        tenureMonths: 24,
      },
      documents: {},
      signature: {},
    };

    const result = fullFormSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
