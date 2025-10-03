import DashboardSideBar from '@/app/components/DashboardSideBar/DashboardSideBar';
import PurchaseHistory from '@/app/components/PurchaseHistory/PurchaseHistory';

const purchasesPage = () => {
  return <>
  <div className="flex gap-8 px-52 h-full">
    <DashboardSideBar />
  <div className="flex-1">
  <PurchaseHistory />
  </div>
  </div>
  </>
};

export default purchasesPage;