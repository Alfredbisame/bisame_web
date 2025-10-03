import React from 'react';

interface PricingSectionProps {
  price: string;
  onPriceChange: (value: string) => void;
}

const PricingSection: React.FC<PricingSectionProps> = ({ price, onPriceChange }) => {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-blue-700">Pricing</h2>
      <div className="flex items-center border border-blue-300 rounded-lg px-4 py-3 text-blue-700 text-base font-medium bg-blue-50/30 focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 transition-all duration-200">
        <span className="mr-3 font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          placeholder="Enter price"
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          className="w-full bg-transparent placeholder-blue-400 focus:outline-none text-blue-700 text-base font-medium"
          aria-label="Price"
        />
      </div>
    </div>
  );
};

export default PricingSection;
