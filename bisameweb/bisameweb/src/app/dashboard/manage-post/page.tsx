import DashboardSideBar from '@/app/components/DashboardSideBar/DashboardSideBar';
import ProductTabs from '@/app/components/ManagePost/ProductTabs';

const PostPage = () => {
  return <>
  <div className="flex gap-8 px-52 h-full">
    <DashboardSideBar />
  <div className="flex-1">
  <ProductTabs />
  </div>
  </div>
  </>
};

export default PostPage;
