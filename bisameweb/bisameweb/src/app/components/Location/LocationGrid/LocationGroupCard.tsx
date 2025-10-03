import React from 'react';
import LocationItem from './LocationItem';
import { LocationGroup } from './types';

// Import the LocationData type from LocationItem
import type { LocationData } from './LocationItem';

interface LocationGroupCardProps<T extends LocationData> {
  group: LocationGroup<T>;
  onLocationClick: (location: T) => void;
  isDropdownMode?: boolean;
  itemType?: 'region' | 'city' | 'district';
}

function LocationGroupCard<T extends LocationData>({
  group,
  onLocationClick,
  isDropdownMode = false,
  itemType = 'region'
}: LocationGroupCardProps<T>) {
  const getGroupTitle = (letter: string, itemType: string) => {
    if (itemType === 'city' || itemType === 'district') {
      return `${letter} ${itemType === 'city' ? 'Cities' : 'Districts'}`;
    }
    // For regions
    const regionTitles: Record<string, string> = {
      'A': 'Ashanti Region',
      'B': 'Brong Ahafo Region',
      'C': 'Central Region',
      'E': 'Eastern Region',
      'G': 'Greater Accra Region',
      'N': 'Northern Region',
      'U': 'Upper Regions',
      'V': 'Volta Region',
      'W': 'Western Region'
    };
    return regionTitles[letter] || `${letter} Regions`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      {/* Letter Header */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
            <span className={`font-bold text-white ${isDropdownMode ? 'text-lg' : 'text-xl'}`}>
              {group.letter}
            </span>
          </div>
          <div>
            <h3 className={`font-semibold text-white ${isDropdownMode ? 'text-sm' : 'text-lg'}`}>
              {getGroupTitle(group.letter, itemType)}
            </h3>
            <p className={`text-orange-100 ${isDropdownMode ? 'text-xs' : 'text-sm'}`}>
              {group.locations.length} {itemType}{group.locations.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>
      {/* Locations List */}
      <div className="p-2">
        {group.locations.map((location, index) => (
          <LocationItem
            key={index}
            location={location}
            onLocationClick={onLocationClick}
            isDropdownMode={isDropdownMode}
            showDivider={index < group.locations.length - 1}
            itemType={itemType}
          />
        ))}
      </div>
    </div>
  );
}

export default LocationGroupCard; 