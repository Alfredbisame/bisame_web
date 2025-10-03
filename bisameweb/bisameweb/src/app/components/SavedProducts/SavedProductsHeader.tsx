import React from 'react';

interface SavedProductsHeaderProps {
  productsCount: number;
}

const SavedProductsHeader: React.FC<SavedProductsHeaderProps> = ({ productsCount }) => (
  <div className="mb-8">
    <h1 className="text-2xl font-bold text-gray-900 mb-2">Saved Products</h1>
    <p className="text-gray-600">
      You have {productsCount} saved {productsCount === 1 ? 'item' : 'items'}
    </p>
  </div>
);

export default SavedProductsHeader; 