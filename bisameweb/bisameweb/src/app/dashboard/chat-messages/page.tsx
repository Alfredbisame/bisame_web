"use client";
import DashboardSideBar from "@/app/components/DashboardSideBar/DashboardSideBar";
import Messages from "../../Messages/Messages"


const MessagePage = () => {
  return (
    <>
    <div className="flex gap-8 px-52 h-full">
      <DashboardSideBar />
      <div className="flex-1">
      <Messages  />
      </div>
      </div>
    </>
  );
};

export default MessagePage;