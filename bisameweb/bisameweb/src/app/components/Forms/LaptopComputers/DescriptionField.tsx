import React from 'react';

interface DescriptionFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const DescriptionField: React.FC<DescriptionFieldProps> = ({ value, onChange }) => {
  const maxLength = 850;

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-blue-700">Description</h2>
      <div className="relative">
        <textarea
          rows={4}
          maxLength={maxLength}
          placeholder="Enter a detailed description of your listing..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-blue-300 rounded-lg p-4 text-blue-500 text-base resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all duration-200 bg-blue-50/30"
          aria-label="Description"
        />
        <div
          className="absolute bottom-3 right-3 text-sm text-blue-500 bg-white px-2 py-1 rounded-md shadow-sm"
          aria-live="polite"
        >
          {value.length} / {maxLength}
        </div>
      </div>
    </div>
  );
};

export default DescriptionField;
