'use client';

import React from 'react';
import { MobileCategoryPage } from '../components/MobileCategoryPage';

const CategoriesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
           {/* Main Content */}
      <main className="p-4">
        <MobileCategoryPage />
      </main>
    </div>
  );
};

export default CategoriesPage; 