'use client';
import React from 'react';
import LocationHeader from './LocationHeader';
import LocationGrid from './LocationGrid';
import { Region, District } from './LocationGrid/types';
import { useDistricts } from './hooks/useDistricts';

interface DistrictBrowserProps {
  selectedRegion: Region;
  onDistrictSelect: (districtName: string, districtHref: string) => void;
  onBackToRegions: () => void;
  isDropdownMode?: boolean;
}

const DistrictBrowser: React.FC<DistrictBrowserProps> = ({
  selectedRegion,
  onDistrictSelect,
  onBackToRegions,
  isDropdownMode = false
}) => {
  const {
    districtGroups,
    totalAds,
    searchTerm,
    handleSearchChange
  } = useDistricts(selectedRegion);

  const handleDistrictClick = (district: District) => {
    onDistrictSelect(
      district.district,
      `/location/${encodeURIComponent(district.district.trim().toLowerCase().replace(/\s+/g, '-') )}`
    );
  };

  return (
    <div className={isDropdownMode ? 'p-4' : 'max-w-7xl mx-auto p-6'}>
      <LocationHeader
        title={selectedRegion.region}
        totalAds={totalAds}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        onResetClick={onBackToRegions}
        isDropdownMode={isDropdownMode}
        showBackButton={true}
        backButtonText="← Back to All Regions"
      />
      <LocationGrid
        locationGroups={districtGroups}
        onLocationClick={handleDistrictClick}
        isDropdownMode={isDropdownMode}
        itemType="district"
      />
    </div>
  );
};

export default DistrictBrowser; 