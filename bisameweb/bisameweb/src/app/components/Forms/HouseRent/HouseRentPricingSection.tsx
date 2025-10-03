import React from 'react';

interface HouseRentPricingSectionProps {
  rentPrice: string;
  agencyFee: string;
  cautionFee: string;
  onRentPriceChange: (value: string) => void;
  onAgencyFeeChange: (value: string) => void;
  onCautionFeeChange: (value: string) => void;
}

const HouseRentPricingSection: React.FC<HouseRentPricingSectionProps> = ({ 
  rentPrice, 
  agencyFee, 
  cautionFee, 
  onRentPriceChange, 
  onAgencyFeeChange, 
  onCautionFeeChange 
}) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-blue-700">Pricing</h2>
      
      {/* Rent Price */}
      <div className="flex items-center border border-blue-300 rounded-lg px-4 py-3 text-blue-700 text-base font-medium bg-blue-50/30 focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 transition-all duration-200">
        <span className="mr-3 font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          placeholder="Enter rent price"
          value={rentPrice}
          onChange={(e) => onRentPriceChange(e.target.value)}
          className="w-full bg-transparent placeholder-blue-400 focus:outline-none text-blue-700 text-base font-medium"
          aria-label="Rent Price"
        />
      </div>

      {/* Agency Fee */}
      <div className="flex items-center border border-blue-300 rounded-lg px-4 py-3 text-blue-700 text-base font-medium bg-blue-50/30 focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 transition-all duration-200">
        <span className="mr-3 font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          placeholder="Enter agency fee"
          value={agencyFee}
          onChange={(e) => onAgencyFeeChange(e.target.value)}
          className="w-full bg-transparent placeholder-blue-400 focus:outline-none text-blue-700 text-base font-medium"
          aria-label="Agency Fee"
        />
      </div>

      {/* Caution Fee */}
      <div className="flex items-center border border-blue-300 rounded-lg px-4 py-3 text-blue-700 text-base font-medium bg-blue-50/30 focus-within:ring-2 focus-within:ring-orange-400 focus-within:border-orange-400 transition-all duration-200">
        <span className="mr-3 font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded">
          GH₵
        </span>
        <input
          type="text"
          placeholder="Enter caution fee"
          value={cautionFee}
          onChange={(e) => onCautionFeeChange(e.target.value)}
          className="w-full bg-transparent placeholder-blue-400 focus:outline-none text-blue-700 text-base font-medium"
          aria-label="Caution Fee"
        />
      </div>
    </div>
  );
};

export default HouseRentPricingSection;
