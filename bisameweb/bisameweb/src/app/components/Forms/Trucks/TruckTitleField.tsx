'use client';

import React, { useState, useEffect } from 'react';

interface TruckTitleFieldProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

const TruckTitleField: React.FC<TruckTitleFieldProps> = ({
  value,
  onChange,
  maxLength = 60
}) => {
  const [charCount, setCharCount] = useState(value.length);

  useEffect(() => {
    setCharCount(value.length);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= maxLength) {
      onChange(newValue);
      setCharCount(newValue.length);
    }
  };

  return (
    <div className="relative w-full">
      <input
        type="text"
        maxLength={maxLength}
        id="title"
        name="title"
        placeholder="Title*"
        value={value}
        onChange={handleChange}
        className="border border-blue-300 rounded-md px-4 py-3 pr-16 text-blue-700 text-base font-normal placeholder-[#7ea3b8] bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transition-all duration-200 w-full"
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[#6b8ca6] select-none bg-white px-1 rounded pointer-events-none">
        {charCount} / {maxLength}
      </span>
    </div>
  );
};

export default TruckTitleField;
