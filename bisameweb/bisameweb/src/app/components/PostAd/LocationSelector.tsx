'use client';

import LocationButton from './LocationSelectorComponents/LocationButton';
import LocationModal from './LocationSelectorComponents/LocationModal';
import { useLocationSelector } from './LocationSelectorComponents/useLocationSelector';

interface LocationSelectorProps {
  selectedLocation: string;
  onSelect: (location: string) => void;
}

const LocationSelector = ({ selectedLocation, onSelect }: LocationSelectorProps) => {
  const {
    isOpen,
    searchTerm,
    selectedRegion,
    filteredLocations,
    locationData,
    loading,
    error,
    handleLocationSelect,
    handleRegionSelect,
    openModal,
    closeModal,
    setSearchTerm,
  } = useLocationSelector({ onSelect });

  return (
    <>
      <LocationButton 
        selectedLocation={selectedLocation} 
        onOpen={openModal}
      />
      
      <LocationModal
        isOpen={isOpen}
        searchTerm={searchTerm}
        selectedRegion={selectedRegion}
        filteredLocations={filteredLocations}
        selectedLocation={selectedLocation}
        locationData={locationData}
        loading={loading}
        error={error}
        onClose={closeModal}
        onSearchChange={setSearchTerm}
        onRegionSelect={handleRegionSelect}
        onLocationSelect={handleLocationSelect}
      />
    </>
  );
};

export default LocationSelector;




// import { ChevronRight, MapPin } from 'lucide-react';

// interface LocationSelectorProps {
//   selectedLocation: string;
//   onSelect: (location: string) => void;
// }

// const LocationSelector = ({ selectedLocation, onSelect }: LocationSelectorProps) => {
//   const handleClick = () => {
//     // This would typically open a location selection modal/page
//     console.log('Open location selector');
//   };
  
//   return (
//     <div className="space-y-2">
//       <label className="block text-sm font-semibold text-gray-700 mb-2">
//         Location *
//       </label>
//       <button
//         type="button"
//         onClick={handleClick}
//         className={`w-full flex justify-between items-center border-2 rounded-xl px-4 py-4 text-sm font-medium transition-all duration-200 hover:shadow-md ${
//           selectedLocation
//             ? 'border-orange-300 bg-orange-50 text-orange-700'
//             : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50'
//         }`}
//       >
//         <div className="flex items-center space-x-3">
//           <MapPin className={`w-5 h-5 ${selectedLocation ? 'text-orange-500' : 'text-gray-400'}`} />
//           <span>{selectedLocation || 'Select Location'}</span>
//         </div>
//         <ChevronRight className={`w-5 h-5 transition-transform ${selectedLocation ? 'text-orange-500' : 'text-gray-400'}`} />
//       </button>
//       {!selectedLocation && (
//         <p className="text-xs text-gray-500 mt-1">Choose where your item is located</p>
//       )}
//     </div>
//   );
// };

// export default LocationSelector;
