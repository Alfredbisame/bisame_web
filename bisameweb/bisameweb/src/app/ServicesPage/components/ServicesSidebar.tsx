import FilterCategory from '../../components/ShopSideBar/FilterCategory';
import PriceRange from '../../components/ShopSideBar/PriceRange';
import PopularBrands from '../../components/ShopSideBar/PopularBrands';
import PopularTags from '../../components/ShopSideBar/PopularTags';

const ServicesSidebar = () => {
  return (
    <div className="w-full md:w-1/3">
      <FilterCategory />
      <PriceRange />
      <PopularBrands />
      <PopularTags />
    </div>
  );
};

export default ServicesSidebar; 