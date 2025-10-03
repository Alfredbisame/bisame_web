import React, { useState } from 'react';
import { ServiceModal } from './ServiceModal';

interface ServiceCategorySelectorProps {
  onServiceSelect: (selection: { category: string; subcategory: string; childcategory: string }) => void;
  selectedService?: { category: string; subcategory: string; childcategory: string } | null;
  className?: string;
  placeholder?: string;
}

export const ServiceCategorySelector: React.FC<ServiceCategorySelectorProps> = ({
  onServiceSelect,
  selectedService,
  className = '',
  placeholder = 'Select a service...',
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleServiceSelect = (selection: { category: string; subcategory: string; childcategory: string }) => {
    onServiceSelect(selection);
  };

  const getDisplayText = () => {
    if (!selectedService) return placeholder;
    
    return `${selectedService.category} > ${selectedService.subcategory} > ${selectedService.childcategory}`;
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleOpenModal}
        className={`
          w-full px-3 py-2 text-left border rounded-md transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          ${selectedService 
            ? 'bg-blue-50 border-blue-300 text-blue-900' 
            : 'bg-white border-gray-300 text-gray-500 hover:border-gray-400'
          }
        `}
      >
        <div className="flex items-center justify-between">
          <span className="truncate">{getDisplayText()}</span>
          <svg 
            className="w-5 h-5 text-gray-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 9l-7 7-7-7" 
            />
          </svg>
        </div>
      </button>

      <ServiceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onServiceSelect={handleServiceSelect}
      />
    </div>
  );
}; 