"use client";

import React from 'react';
import { useSearchParams } from 'next/navigation';

interface SearchableWrapperProps {
  children: React.ReactNode;
  searchFields?: string[];
  data?: Record<string, unknown>[];
  renderItem?: (item: Record<string, unknown>) => React.ReactNode;
  noResultsComponent?: React.ReactNode;
}

const SearchableWrapper: React.FC<SearchableWrapperProps> = ({
  children,
  searchFields = [],
  data = [],
  renderItem,
  noResultsComponent = <div className="text-center py-8 text-gray-500">No results found</div>
}) => {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get('q') || '';
  
  // If no search term or no data to filter, render children as is
  if (!searchTerm || !data.length || !searchFields.length) {
    return <>{children}</>;
  }
  
  // Filter data based on search term
  const filteredData = data.filter(item => {
    const searchLower = searchTerm.toLowerCase();
    
    return searchFields.some(field => {
      const fieldValue = getNestedValue(item, field);
      if (typeof fieldValue === 'string') {
        return fieldValue.toLowerCase().includes(searchLower);
      }
      if (typeof fieldValue === 'number') {
        return fieldValue.toString().includes(searchLower);
      }
      return false;
    });
  });
  
  // If no results found
  if (filteredData.length === 0) {
    return <>{noResultsComponent}</>;
  }
  
  // If renderItem function is provided, use it to render filtered data
  if (renderItem) {
    return (
      <div className="search-results">
        <div className="mb-4 text-sm text-gray-500">
          Found {filteredData.length} results for &quot;{searchTerm}&quot;
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredData.map((item, index) => (
            <React.Fragment key={index}>
              {renderItem(item)}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }
  
  // If no renderItem function, just render children
  return <>{children}</>;
};

export default SearchableWrapper;

// Helper function to get nested object values by path (e.g., "user.profile.name")
const getNestedValue = (obj: Record<string, unknown>, path: string): unknown => {
  return path.split('.').reduce((prev: unknown, curr: string) => {
    return prev && typeof prev === 'object' && prev !== null && curr in prev ? (prev as Record<string, unknown>)[curr] : null;
  }, obj);
};

