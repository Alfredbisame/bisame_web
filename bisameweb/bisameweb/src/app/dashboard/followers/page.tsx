import DashboardSideBar from "@/app/components/DashboardSideBar/DashboardSideBar";
import FollowersFollowing from "@/app/components/FollowersFollowing/FollowersFollowing";


const FollowingPage = () => {
    return <>
    <div className="flex gap-6 px-52 h-full">
        <DashboardSideBar />
        <div className="flex-1">
        <FollowersFollowing />
        </div>
    </div>
    </>
}

export default FollowingPage;