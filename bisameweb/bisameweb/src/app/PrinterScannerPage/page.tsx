import React from 'react';
import PrinterScanners from '@/app/components/Forms/PrinterScanner/PrinterScanners';
import { PostAdFormProvider } from '@/app/components/PostAd/PostAdFormComponents/FormContext';

const PrinterScannerPage: React.FC = () => {
  return (
    <PostAdFormProvider>
      <PrinterScanners />
    </PostAdFormProvider>
  );
};

export default PrinterScannerPage;
