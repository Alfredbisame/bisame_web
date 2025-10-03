import React from 'react';
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface AlcoholicNonAlcoholicBeveragesFormHeaderProps {
  onBack?: () => void;
  onClear?: () => void;
}

const AlcoholicNonAlcoholicBeveragesFormHeader: React.FC<AlcoholicNonAlcoholicBeveragesFormHeaderProps> = ({ onBack, onClear }) => {
  return (
    <div className="border-b border-blue-100 pb-6">
      <div className="flex items-center justify-between mb-4">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-200 p-2 rounded-lg hover:bg-blue-50"
          aria-label="Go back"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>

        {/* Clear Button */}
        <button
          type="button"
          onClick={onClear}
          className="flex items-center space-x-2 text-gray-500 hover:text-red-600 transition-colors duration-200 p-2 rounded-lg hover:bg-red-50"
          aria-label="Clear form"
        >
          <span className="font-medium">Clear</span>
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
      
      {/* Title and Description */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">
          List Your Alcoholic/Non Alcoholic Beverages Service For Free
        </h1>
        <p className="text-blue-600 text-lg">
          Fill in the details to create your alcoholic/non alcoholic beverages service listing
        </p>
      </div>
    </div>
  );
};

export default AlcoholicNonAlcoholicBeveragesFormHeader;
