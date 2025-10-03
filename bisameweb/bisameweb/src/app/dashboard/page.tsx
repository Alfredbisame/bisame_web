import DashboardSideBar from '../components/DashboardSideBar/DashboardSideBar';
import DashboardContent from '../components/Dashboard/DashboardContent';
import BrowsingHistory from '../components/BrowsingHistory/BrowsingHistory';
import DashboardHeader from '../components/Dashboard/DashboardHeader';

const DashboardPage = () => {
  return (
    <div className="flex gap-8 px-52">
      <DashboardSideBar />
      <div className="flex-1">
        <DashboardHeader />
        <DashboardContent />
        <BrowsingHistory />
      </div>
    </div>
  );
};

export default DashboardPage;
