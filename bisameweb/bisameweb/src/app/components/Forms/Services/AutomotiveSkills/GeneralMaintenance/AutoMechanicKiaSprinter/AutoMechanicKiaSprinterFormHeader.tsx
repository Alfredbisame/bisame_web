import React from 'react';
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { SweetAlert } from '../../../../Cars/Alert/SweetAlert';

interface AutoMechanicKiaSprinterFormHeaderProps {
  onBack?: () => void;
  onClear?: () => void;
}

const AutoMechanicKiaSprinterFormHeader: React.FC<AutoMechanicKiaSprinterFormHeaderProps> = ({ onBack, onClear }) => {
  const handleClearClick = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent any default behavior
    try {
      const confirmed = await SweetAlert.confirmClearForm();
      if (confirmed && onClear) {
        onClear();
        // Show success message after clearing
        await SweetAlert.success(
          'Form Cleared!',
          'All auto mechanic Kia/Sprinter general maintenance service form data has been successfully cleared.'
        );
      }
    } catch (error) {
      console.error('Error clearing form:', error);
    }
  };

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
          onClick={handleClearClick}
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
          List Your Auto Mechanic (Kia/Sprinter/others) Service For Free
        </h1>
        <p className="text-blue-600 text-lg">
          Fill in the details to create your auto mechanic Kia/Sprinter/others service listing
        </p>
      </div>
    </div>
  );
};

export default AutoMechanicKiaSprinterFormHeader;
