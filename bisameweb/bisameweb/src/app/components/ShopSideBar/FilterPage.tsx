import ActiveFilters from '@/app/components/ShopSideBar/ActiveFilters';

const FilterPage = () => {
  const activeFilters = [
    { id: 'electronics', label: 'Electronics Devices' },
    { id: '5-star', label: '5 Star Rating' },
  ];

  const handleRemoveFilter = (filterId: string) => {
    console.log('Removing filter:', filterId);
  };

  return (
    <ActiveFilters
      filters={activeFilters}
      resultsCount={65867}
      onRemoveFilter={handleRemoveFilter}
    />
  );
};

export default FilterPage;
