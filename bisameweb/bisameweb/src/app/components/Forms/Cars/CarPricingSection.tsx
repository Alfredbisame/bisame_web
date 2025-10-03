import React from 'react';

interface CarPricingSectionProps {
  price: string;
  onPriceChange: (value: string) => void;
}

const CarPricingSection: React.FC<CarPricingSectionProps> = ({ price, onPriceChange }) => {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-[#7ea3b8]">Pricing</h2>
      <div className="flex items-center border border-[#7ea3b8] rounded-lg px-4 py-3 text-[#7ea3b8] text-base font-medium bg-[#f8fafb]/30 focus-within:ring-2 focus-within:ring-[#6b94aa] focus-within:border-[#6b94aa] transition-all duration-200">
        <span className="mr-3 font-semibold text-[#6b94aa] bg-[#e9f0f6] px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          placeholder="Enter price"
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          className="w-full bg-transparent placeholder-[#7ea3b8] focus:outline-none text-[#7ea3b8] text-base font-medium"
          aria-label="Car price"
        />
      </div>
    </div>
  );
};

export default CarPricingSection;
