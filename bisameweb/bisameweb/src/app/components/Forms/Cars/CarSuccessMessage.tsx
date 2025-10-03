import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface CarSuccessMessageProps {
  message: string;
  className?: string;
}

const CarSuccessMessage: React.FC<CarSuccessMessageProps> = ({ message, className = '' }) => {
  if (!message) return null;

  return (
    <div className={`flex items-center space-x-2 text-green-600 text-sm mt-1 ${className}`}>
      <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default CarSuccessMessage;
