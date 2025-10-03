// import SearchBar from '@/app/components/ShopSideBar/SearchBar';
import SortDropdown from '@/app/components/ShopSideBar/SortDropdown';

const SearchSort = () => {
  return (
    <div className="flex items-center gap-4 p-4">
      <div className="flex-grow">
        {/* <SearchBar /> */}
      </div>
      <div className="w-48 mr-16">
        <SortDropdown />
      </div>
    </div>
  );
};

export default SearchSort;
