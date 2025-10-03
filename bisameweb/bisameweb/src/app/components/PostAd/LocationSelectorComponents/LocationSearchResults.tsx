import { MapPin } from 'lucide-react';
import { LocationItem } from './locationData';

interface LocationSearchResultsProps {
  filteredLocations: LocationItem[];
  onLocationSelect: (location: string) => void;
}

const LocationSearchResults = ({ filteredLocations, onLocationSelect }: LocationSearchResultsProps) => {
  if (filteredLocations.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-300" />
        <p>No locations found</p>
        <p className="text-sm">Try a different search term</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filteredLocations.map(({ city, region }) => (
        <button
          key={`${region}-${city}`}
          onClick={() => onLocationSelect(city)}
          className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div className="font-medium text-gray-800">{city}</div>
          <div className="text-sm text-gray-500">{region} Region</div>
        </button>
      ))}
    </div>
  );
};

export default LocationSearchResults;
