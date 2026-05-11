import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { type FullFormData } from '../schemas/formSchema';
import { Search, MapPin } from 'lucide-react';

const mockAddresses = [
  { line1: '123 Tech Park', city: 'Bangalore', state: 'Karnataka', zip: '560001' },
  { line1: '456 Business Square', city: 'Mumbai', state: 'Maharashtra', zip: '400001' },
  { line1: '789 Innovation Way', city: 'Hyderabad', state: 'Telangana', zip: '500001' },
  { line1: '321 Creative Lane', city: 'New Delhi', state: 'Delhi', zip: '110001' },
];

export const Step3Address: React.FC = () => {
  const { register, setValue, formState: { errors } } = useFormContext<FullFormData>();
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState<typeof mockAddresses>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    if (val.length > 2) {
      setSuggestions(mockAddresses.filter(a => a.line1.toLowerCase().includes(val.toLowerCase())));
    } else {
      setSuggestions([]);
    }
  };

  const selectAddress = (addr: typeof mockAddresses[0]) => {
    setValue('address.addressLine1', addr.line1);
    setValue('address.city', addr.city);
    setValue('address.state', addr.state);
    setValue('address.zipCode', addr.zip);
    setSearch(addr.line1);
    setSuggestions([]);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">Current Address</h2>
        <p className="text-gray-500 mt-1">Start typing to find your address</p>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search address..."
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
        />
        {suggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg">
            {suggestions.map((addr, i) => (
              <div
                key={i}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                onClick={() => selectAddress(addr)}
              >
                <MapPin size={16} className="text-gray-400" />
                <span>{addr.line1}, {addr.city}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <div className="md:col-span-2 space-y-2">
          <label className="block text-sm font-medium text-gray-700">Address Line 1</label>
          <input
            {...register('address.addressLine1')}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.address?.addressLine1 && <p className="text-red-500 text-xs">{errors.address.addressLine1.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">City</label>
          <input
            {...register('address.city')}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.address?.city && <p className="text-red-500 text-xs">{errors.address.city.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">State</label>
          <input
            {...register('address.state')}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.address?.state && <p className="text-red-500 text-xs">{errors.address.state.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">ZIP Code</label>
          <input
            {...register('address.zipCode')}
            className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500"
          />
          {errors.address?.zipCode && <p className="text-red-500 text-xs">{errors.address.zipCode.message}</p>}
        </div>
      </div>
    </div>
  );
};
