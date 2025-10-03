import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useSave } from './hooks/useSave';

interface SaveIconProps {
  className?: string;
}

const SaveIcon: React.FC<SaveIconProps> = ({
  className = ''
}) => {
  const [_isHovered, setIsHovered] = useState(false);
  const { isSaved, toggleSave, loading: isLoading, lastSaveError } = useSave();

  const handleSaveClick = async () => {
    if (isLoading) return;
    await toggleSave();
  };
  
  return (
    <button
      onClick={handleSaveClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={isLoading}
      title={isSaved ? 'Remove from saved' : 'Save for later'}
      className={`
        flex items-center justify-center w-10 h-10 rounded-full
        transition-all duration-300 transform hover:scale-110 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${isSaved
          ? 'bg-red-50 text-red-500 hover:bg-red-100 focus:ring-red-500'
          : 'bg-blue-50 text-orange-500 hover:bg-orange-100 focus:ring-orange-400'
        }
        ${isLoading ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {isLoading ? (
        <div className={`w-4 h-4 border-2 rounded-full animate-spin ${
          isSaved ? 'border-red-500 border-t-transparent' : 'border-gray-500 border-t-transparent'
        }`} />
      ) : (
        <>
          {/* Show filled heart only if no error and saved, else outline */}
          {!lastSaveError && isSaved ? (
            <FaHeart className="w-5 h-5" />
          ) : (
            <FaRegHeart className="w-5 h-5" />
          )}
        </>
      )}
    </button>
  );
};

export default SaveIcon;
