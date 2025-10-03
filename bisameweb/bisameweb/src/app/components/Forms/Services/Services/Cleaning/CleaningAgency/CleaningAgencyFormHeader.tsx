'use client';
import React from 'react';
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { SweetAlert } from '@/app/components/Forms/Cars/Alert/SweetAlert';

interface CleaningAgencyFormHeaderProps {
  onBack: () => void;
  onClear: () => void;
}

const CleaningAgencyFormHeader: React.FC<CleaningAgencyFormHeaderProps> = ({ onBack, onClear }) => {
  const handleClearClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      const confirmed = await SweetAlert.confirmClearForm();
      if (confirmed && onClear) {
        onClear();
        await SweetAlert.success(
          'Form Cleared!',
          'All cleaning agency service form data has been successfully cleared.'
        );
      }
    } catch (error) {
      console.error('Error clearing form:', error);
    }
  };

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
          onClick={handleClearClick}
          className="flex items-center space-x-2 text-gray-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
          aria-label="Clear form"
        >
          <span className="font-medium">Clear</span>
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">
          List Your Cleaning Agency Service For Free
        </h1>
        <p className="text-blue-600 text-lg">
          Provide essential details to showcase your cleaning agency
        </p>
      </div>
    </div>
  );
};

export default CleaningAgencyFormHeader;
