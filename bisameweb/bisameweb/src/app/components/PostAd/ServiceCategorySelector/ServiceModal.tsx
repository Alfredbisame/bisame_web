import React, { useState, useEffect } from 'react';
import { useServiceData, searchChildCategories } from './useServiceData';
import { useServiceSelector } from './useServiceSelector';
import { ServiceGrid } from './ServiceGrid';
import { ServiceSearchResults } from './ServiceSearchResults';

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onServiceSelect: (selection: { category: string; subcategory: string; childcategory: string }) => void;
  className?: string;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  isOpen,
  onClose,
  onServiceSelect,
}) => {
  const { data: services, loading, error, refetch } = useServiceData();
  const { selectedService, setSelectedService, clearSelection } = useServiceSelector();
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Transform search results to match expected interface
  const rawSearchResults = searchChildCategories(services, searchTerm);
  const searchResults = rawSearchResults.map(result => ({
    childcategory: { childcategory: result.childcategory },
    parentSubcategory: result.parentSubcategory,
    parentCategory: result.parentCategory,
  }));

  useEffect(() => {
    if (searchTerm.trim()) {
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  }, [searchTerm]);

  const handleServiceSelect = (selection: { category: string; subcategory: string; childcategory: string }) => {
    setSelectedService(selection);
    onServiceSelect(selection);
    onClose();
  };

  const handleClose = () => {
    setSearchTerm('');
    setShowSearchResults(false);
    clearSelection();
    onClose();
  };

  const handleRetry = () => {
    refetch();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"
          onClick={handleClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-50 to-blue-50 px-6 pt-6 pb-4 sm:p-8 sm:pb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">
                  Select a Service
                </h3>
                <p className="text-gray-600 text-sm">
                  Choose from our comprehensive list of services
                </p>
              </div>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600 text-2xl p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Search input */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search services by name, category, or subcategory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Content */}
          <div className="bg-white px-6 pb-6 sm:p-8 sm:pb-8">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-3 border-orange-500 border-t-transparent"></div>
                <span className="ml-3 text-gray-600 font-medium">Loading services...</span>
              </div>
            )}

            {error && (
              <div className="text-center py-12">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                  <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <p className="text-red-600 mb-6 font-medium">{error}</p>
                <button
                  onClick={handleRetry}
                  className="px-6 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-700 transition-colors font-medium shadow-sm"
                >
                  Try Again
                </button>
              </div>
            )}

            {!loading && !error && services && (
              <div className="max-h-[500px] overflow-y-auto">
                {showSearchResults ? (
                  <ServiceSearchResults
                    results={searchResults}
                    selectedService={selectedService}
                    onServiceSelect={handleServiceSelect}
                    onClose={() => {
                      setSearchTerm('');
                      setShowSearchResults(false);
                    }}
                  />
                ) : (
                  <ServiceGrid
                    services={services}
                    selectedService={selectedService}
                    onServiceSelect={handleServiceSelect}
                  />
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 sm:px-8 sm:py-6 border-t border-gray-100">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 bg-gray-600 text-white rounded-xl hover:bg-gray-700 transition-colors font-medium shadow-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 