'use client';

import React from 'react';

interface VehiclePartsTitleFieldProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  placeholder?: string;
  required?: boolean;
}

const VehiclePartsTitleField: React.FC<VehiclePartsTitleFieldProps> = ({
  value,
  onChange,
  maxLength = 60,
  placeholder = "Title*",
  required = true
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= maxLength) {
      onChange(newValue);
    }
  };

  return (
    <div className="relative">
      <textarea
        maxLength={maxLength}
        rows={2}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        required={required}
        className="w-full border border-blue-300 rounded-md px-4 py-2 text-blue-700 placeholder-[#7ea3b8] resize-none focus:outline-none focus:ring-1 focus:ring-blue-300 font-sans text-base bg-white hover:border-orange-400 hover:bg-orange-50 transition-all duration-200"
      />
      <div className="absolute top-6 right-3 text-xs text-[#7ea3b8] font-sans select-none">
        {value.length} / {maxLength}
      </div>
    </div>
  );
};

export default VehiclePartsTitleField;
