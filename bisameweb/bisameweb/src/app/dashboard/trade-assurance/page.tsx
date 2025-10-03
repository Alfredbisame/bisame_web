import DashboardSideBar from "@/app/components/DashboardSideBar/DashboardSideBar";
import TradeAssuranceProducts from "@/app/components/DashboardTradeAssurance/TradeAssuranceProducts";


const TradeAssurancePage = () => {
  return (
    <>
    <div className="flex gap-8 px-52 h-full">
    <DashboardSideBar />
    <div className="flex-1">
   <TradeAssuranceProducts />
  </div>
  </div>
    </>
  );
};

export default TradeAssurancePage;
