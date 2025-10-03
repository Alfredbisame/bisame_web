import React from 'react';
import ContactSeller from './ContactSeller';
import ReportSeller from './ReportSeller';

interface SellerActionsProps {
  onReport?: () => void;
  className?: string;
  customMessage?: string;
  showSellerInfo?: boolean;
}

const SellerActions: React.FC<SellerActionsProps> = ({
  onReport,
  className = '',
  customMessage}) => {
  return (
    <div className={`mt-4 space-y-2 ${className}`}>
      <ContactSeller
        customMessage={customMessage}
        className="mb-2"
      />
      <ReportSeller
        onReport={onReport}
      />
    </div>
  );
};

export default SellerActions;
