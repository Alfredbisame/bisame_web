import { useState, useMemo, ChangeEvent } from 'react';
import { Region, District, LocationGroup } from '../LocationGrid/types';

export function useDistricts(selectedRegion: Region | null) {
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Group districts by first letter
  const districtGroups: LocationGroup<District>[] = useMemo(() => {
    if (!selectedRegion) return [];
    const filtered = selectedRegion.districts.filter(district =>
      district.district.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const groups: Record<string, District[]> = {};
    filtered.forEach(district => {
      const letter = district.district.trim().charAt(0).toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(district);
    });
    return Object.entries(groups)
      .map(([letter, locations]) => ({ letter, locations }))
      .sort((a, b) => a.letter.localeCompare(b.letter));
  }, [selectedRegion, searchTerm]);

  const totalAds = useMemo(() => {
    if (!selectedRegion) return 0;
    return selectedRegion.districts.reduce((sum, d) => sum + (d.ads || 0), 0);
  }, [selectedRegion]);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return {
    districtGroups,
    totalAds,
    searchTerm,
    setSearchTerm,
    handleSearchChange,
  };
} 