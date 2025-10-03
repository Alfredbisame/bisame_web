
import DashboardSideBar from '@/app/components/DashboardSideBar/DashboardSideBar';
import SavedProducts from './../../components/SavedProducts/SavedProducts';


const SavedProductsPage = () => {
    return (
        <>
    <div className="flex gap-8 px-52 h-full">
      <DashboardSideBar />
    <div className="flex-1">
    <SavedProducts />
    </div>
    </div>
    </>
    );
};

export default SavedProductsPage;