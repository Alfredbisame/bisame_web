import AffiliateManager from '../../components/Affiliate/AffiliateManager';
import DashboardSideBar from '../../components/DashboardSideBar/DashboardSideBar';

const AffiliatePage = () => {
    return <>
    <div className="flex gap-8 px-52 h-full">
      <DashboardSideBar />
    <div className="flex-1">
    <AffiliateManager />
    </div>
    </div>
    </>
};

export default AffiliatePage;
