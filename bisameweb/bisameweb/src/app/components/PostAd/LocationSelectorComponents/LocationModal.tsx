import { X, Search, Loader2, AlertCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import LocationSearchResults from './LocationSearchResults';
import RegionList from './RegionList';
import { LocationItem } from './locationData';
import { RegionData } from './useLocationData';

interface LocationModalProps {
  isOpen: boolean;
  searchTerm: string;
  selectedRegion: string | null;
  filteredLocations: LocationItem[];
  selectedLocation: string;
  locationData?: RegionData[];
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
  onSearchChange: (term: string) => void;
  onRegionSelect: (region: string) => void;
  onLocationSelect: (location: string) => void;
}

const LocationModal = ({
  isOpen,
  searchTerm,
  selectedRegion,
  filteredLocations,
  selectedLocation,
  locationData,
  loading,
  error,
  onClose,
  onSearchChange,
  onRegionSelect,
  onLocationSelect,
}: LocationModalProps) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Handle keyboard events
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus management
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  // Focus trapping
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;

    const modal = modalRef.current;
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          event.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          event.preventDefault();
        }
      }
    };

    modal.addEventListener('keydown', handleTabKey);
    return () => modal.removeEventListener('keydown', handleTabKey);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-4">
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="location-modal-title"
        className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 id="location-modal-title" className="text-lg font-semibold text-gray-800">Select Location</h3>
          <button
            onClick={onClose}
            aria-label="Close location selector"
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100">
          <label htmlFor="location-search" className="sr-only">
            Search locations
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              ref={searchInputRef}
              id="location-search"
              type="text"
              placeholder="Search locations..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
              <span className="ml-2 text-gray-600">Loading locations...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-12 px-4">
              <AlertCircle className="w-12 h-12 text-red-400 mb-3" />
              <p className="text-red-600 text-center mb-2">Failed to load locations</p>
              <p className="text-gray-500 text-sm text-center">{error}</p>
            </div>
          ) : searchTerm ? (
            <div className="p-4">
              <LocationSearchResults
                filteredLocations={filteredLocations}
                onLocationSelect={onLocationSelect}
              />
            </div>
          ) : (
            <RegionList
              selectedRegion={selectedRegion}
              selectedLocation={selectedLocation}
              onRegionSelect={onRegionSelect}
              onLocationSelect={onLocationSelect}
              locationData={locationData}
            />
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            Can&apos;t find your location? Contact Bisame support to add it.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
