import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface VehiclePartsSuccessMessageProps {
  message: string;
  className?: string;
}

const VehiclePartsSuccessMessage: React.FC<VehiclePartsSuccessMessageProps> = ({ 
  message, 
  className = '' 
}) => {
  if (!message) return null;

  return (
    <div className={`flex items-center space-x-2 text-green-600 text-sm mt-1 ${className}`}>
      <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default VehiclePartsSuccessMessage;
