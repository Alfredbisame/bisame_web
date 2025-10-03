'use client';
import React from 'react';
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface LogisticsFormHeaderProps {
  onBack: () => void;
  onClear: () => void;
}

const LogisticsFormHeader: React.FC<LogisticsFormHeaderProps> = ({ onBack, onClear }) => {
  return (
    <div className="border-b border-blue-100 pb-6">
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
        <button
          type="button"
          onClick={onClear}
          className="flex items-center space-x-2 text-gray-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          <span className="font-medium">Clear</span>
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">
          List Your Logistics Service
        </h1>
        <p className="text-blue-600 text-lg">
          Provide details to advertise your logistics or delivery service
        </p>
      </div>
    </div>
  );
};

export default LogisticsFormHeader;
