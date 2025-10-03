import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface CarErrorMessageProps {
  message: string;
  className?: string;
}

const CarErrorMessage: React.FC<CarErrorMessageProps> = ({ message, className = '' }) => {
  if (!message) return null;

  return (
    <div className={`flex items-center space-x-2 text-red-600 text-sm mt-1 ${className}`}>
      <ExclamationTriangleIcon className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default CarErrorMessage;
