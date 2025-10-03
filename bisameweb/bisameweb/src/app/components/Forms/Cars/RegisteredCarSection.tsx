import React from 'react';

interface RegisteredCarSectionProps {
  value: string;
  onChange: (value: string) => void;
}

const RegisteredCarSection: React.FC<RegisteredCarSectionProps> = ({ value, onChange }) => {
  return (
    <fieldset className="space-y-2">
      <legend className="font-semibold text-sm text-gray-900">Registered Car</legend>
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-3">
          <input
            type="radio"
            id="registered-yes"
            name="registered"
            value="yes"
            checked={value === 'yes'}
            onChange={(e) => onChange(e.target.value)}
            className="w-4 h-4 text-[#7ea3b8] border-gray-300 focus:ring-[#7ea3b8] cursor-pointer"
          />
          <label htmlFor="registered-yes" className="text-gray-900 text-sm cursor-pointer">
            Yes
          </label>
        </div>
        <div className="flex items-center space-x-3">
          <input
            type="radio"
            id="registered-no"
            name="registered"
            value="no"
            checked={value === 'no'}
            onChange={(e) => onChange(e.target.value)}
            className="w-4 h-4 text-blue-100 border-orange-500 focus:ring-orange-600 cursor-pointer"
          />
          <label htmlFor="registered-no" className="text-gray-900 text-sm cursor-pointer">
            No
          </label>
        </div>
      </div>
    </fieldset>
  );
};

export default RegisteredCarSection;
