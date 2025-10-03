import React from 'react';

interface NegotiationOptionsProps {
  value: string;
  onChange: (value: string) => void;
}

const NegotiationOptions: React.FC<NegotiationOptionsProps> = ({ value, onChange }) => {
  const options = [
    { value: 'yes', label: 'Yes', color: 'text-green-600' },
    { value: 'no', label: 'No', color: 'text-red-600' },
    { value: 'not-sure', label: 'Not sure', color: 'text-orange-600' },
  ];

  return (
    <fieldset className="space-y-4">
      <legend className="text-xl font-semibold text-blue-700">
        Are you open to negotiation?
      </legend>
      <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-8 text-base font-medium">
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center space-x-3 cursor-pointer p-3 rounded-lg transition-all duration-200 w-full sm:w-auto ${
              value === option.value
                ? 'bg-orange-100 border-2 border-orange-300 shadow-md'
                : 'hover:bg-blue-50 border-2 border-transparent'
            }`}
          >
            <input
              type="radio"
              name="negotiation"
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="form-radio text-orange-500 focus:ring-orange-400 w-5 h-5"
              aria-label={option.label}
            />
            <span className={`${option.color} font-medium`}>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default NegotiationOptions;
