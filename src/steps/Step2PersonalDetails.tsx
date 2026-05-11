import React from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';

export const Step2PersonalDetails: React.FC = () => {
  const { register, formState: { errors } } = useFormContext<FullFormData>();

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Personal Details</h2>
        <p className="text-gray-500 mt-1">Tell us a bit about yourself</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">First Name</label>
          <input
            {...register('personalDetails.firstName')}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="John"
          />
          {errors.personalDetails?.firstName && (
            <p className="text-red-500 text-xs">{errors.personalDetails.firstName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Last Name</label>
          <input
            {...register('personalDetails.lastName')}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="Doe"
          />
          {errors.personalDetails?.lastName && (
            <p className="text-red-500 text-xs">{errors.personalDetails.lastName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input
            {...register('personalDetails.email')}
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="john.doe@example.com"
          />
          {errors.personalDetails?.email && (
            <p className="text-red-500 text-xs">{errors.personalDetails.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            {...register('personalDetails.phone')}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            placeholder="9876543210"
          />
          {errors.personalDetails?.phone && (
            <p className="text-red-500 text-xs">{errors.personalDetails.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
          <input
            {...register('personalDetails.dob')}
            type="date"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
          />
          {errors.personalDetails?.dob && (
            <p className="text-red-500 text-xs">{errors.personalDetails.dob.message}</p>
          )}
        </div>
      </div>
    </div>
  );
};
