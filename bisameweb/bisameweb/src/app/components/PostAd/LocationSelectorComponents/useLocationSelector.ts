import { useState, useMemo } from 'react';
import { useLocationData, searchDistricts } from './useLocationData';

export interface LocationSelectorCallbacks {
  onSelect: (location: string) => void;
}

export const useLocationSelector = (callbacks: LocationSelectorCallbacks) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const { data: locationData, loading, error } = useLocationData();

  const filteredLocations = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const searchResults = searchDistricts(locationData, searchTerm);
    return searchResults.map(district => ({
      city: district.district,
      region: district.region
    }));
  }, [locationData, searchTerm]);

  const handleLocationSelect = (location: string) => {
    callbacks.onSelect(location);
    closeModal();
  };

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(selectedRegion === region ? null : region);
  };

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSearchTerm('');
    setSelectedRegion(null);
  };

  return {
    // State
    isOpen,
    searchTerm,
    selectedRegion,
    filteredLocations,
    
    // API State
    locationData,
    loading,
    error,
    
    // Handlers
    handleLocationSelect,
    handleRegionSelect,
    openModal,
    closeModal,
    setSearchTerm,
  };
};
