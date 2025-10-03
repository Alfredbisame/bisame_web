import React from 'react';
import { IconType } from 'react-icons';

interface BottomNavItemProps {
  icon: IconType;
  label?: string;
  isActive?: boolean;
  onClick?: () => void;
  href?: string;
  className?: string;
}

const BottomNavItem: React.FC<BottomNavItemProps> = ({
  icon: Icon,
  label,
  isActive = false,
  onClick,
  href,
  className = '',
}) => {
  const baseClasses = "flex items-center gap-2 sm:gap-3 text-white font-semibold text-base sm:text-lg focus:outline-none transition-all duration-200";
  
  const activeClasses = isActive 
    ? "bg-[#145FF7] rounded-full px-4 sm:px-6 py-2 sm:py-3 shadow-[0_0_15px_#3a1cae]" 
    : "text-white text-xl sm:text-2xl hover:scale-110";

  const combinedClasses = `${baseClasses} ${activeClasses} ${className}`;

  const content = (
    <>
      <Icon className={isActive ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"} />
      {isActive && label && <span className="text-sm sm:text-base">{label}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      className={combinedClasses}
      type="button"
      aria-label={label || "Navigation item"}
    >
      {content}
    </button>
  );
};

export default BottomNavItem; 