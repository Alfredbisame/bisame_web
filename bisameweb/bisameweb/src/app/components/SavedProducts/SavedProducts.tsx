"use client";
import React from 'react';
import SavedProductsHeader from './SavedProductsHeader';
import SavedProductsGrid from './SavedProductsGrid';
import EmptySavedProducts from './EmptySavedProducts';
import { useSavedData } from './useSavedData';
import { useDeleteSaveData } from './useDeleteSaveData';
import toast from 'react-hot-toast';

const SavedProducts: React.FC = () => {
  const { data, loading, error } = useSavedData();
  const { deleteSave, loading: deleting, result, error: deleteError, reset } = useDeleteSaveData();

  const products = data?.products || [];

  const handleDelete = async (productPageId: string) => {
    reset();
    const res = await deleteSave(productPageId);
    if (res?.success) {
      toast.success(res.message && typeof res.message === 'string' ? res.message : 'Saved item deleted successfully.');
      // Optionally, trigger a revalidation or mutate SWR cache here
      window.location.reload(); // or use mutate('/api/Dashboard/Saved') if using SWR mutate
    } else {
      toast.error((res && res.message && typeof res.message === 'string') ? res.message : (deleteError?.message || 'Failed to delete saved item.'));
    }
  };

  const handleProductClick = (productId: string, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.delete-button')) {
      return;
    }
    // Handle product navigation here
    console.log('Navigate to product:', productId);
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="border p-2 rounded-md">
                  <div className="h-40 bg-gray-200 rounded mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Something went wrong</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <SavedProductsHeader productsCount={products.length} />
        {/* Products Grid or Empty State */}
        {products.length > 0 ? (
          <SavedProductsGrid
            products={products}
            onDelete={handleDelete}
            onProductClick={handleProductClick}
            deletingId={null} // not used anymore, but if required by grid, pass null
          />
        ) : (
          <EmptySavedProducts />
        )}
      </div>
    </div>
  );
};

export default SavedProducts;
