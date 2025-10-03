"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GiShoppingCart, GiTakeMyMoney } from "react-icons/gi";
import { TfiDashboard } from "react-icons/tfi";
import { BsShieldCheck } from "react-icons/bs";
import { CiSaveDown1 } from "react-icons/ci";
import { MdOutlineRateReview } from "react-icons/md";
import { IoChatbubblesOutline } from "react-icons/io5";
import { BiPurchaseTag } from "react-icons/bi";
import { SlUserFollowing } from "react-icons/sl";
import { TbSettingsSpark } from "react-icons/tb";
import { IoIosLogOut } from "react-icons/io";
import { useState } from 'react';
import DashboardNavList from './DashboardNavList';
import { useLogout } from './useLogout';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  isLogout?: boolean;
}

const DashboardSideBar = () => {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState(pathname);
  const handleLogout = useLogout();

  const navItems: NavItem[] = [
    { icon: <GiShoppingCart />, label: 'Manage Post', href: '/dashboard/manage-post' },
    { icon: <IoChatbubblesOutline />, label: 'Messages', href: '/dashboard/chat-messages' },
    { icon: <GiTakeMyMoney />, label: 'Make Money', href: '/dashboard/make-money' },
    { icon: <BsShieldCheck />, label: 'Trade Assurance', href: '/dashboard/trade-assurance' },
    { icon: <CiSaveDown1 />, label: 'Saved', href: '/dashboard/saved' },
    { icon: <BiPurchaseTag />, label: 'Purchases', href: '/dashboard/purchases' },
    { icon: <MdOutlineRateReview />, label: 'Review', href: '/dashboard/reviews' },
    { icon: <SlUserFollowing />, label: 'Followers', href: '/dashboard/followers' },
    { icon: <TbSettingsSpark />, label: 'Setting', href: '/dashboard/settings' },
    { icon: <IoIosLogOut />, label: 'Log-out', href: '#', isLogout: true }
  ];

  const handleTabClick = (href: string, isLogout?: boolean) => {
    if (isLogout) {
      handleLogout();
      return;
    }
    setActiveTab(href);
  };

  return (
    <div className="shadow-lg rounded-sm w-64 h-1/2 py-8 mt-10">
      <Link href="/dashboard" onClick={() => handleTabClick('/dashboard')}>
        <div className={`py-3 px-4 rounded-t-sm flex items-center cursor-pointer ${
          activeTab === '/dashboard'
            ? 'bg-orange-500 text-white border-l-4 border-blue-600'
            : 'text-gray-700'
        }`}>
          <TfiDashboard className="mr-2" />
          <span>Dashboard</span>
        </div>
      </Link>
      <DashboardNavList navItems={navItems} activeTab={activeTab} onTabClick={handleTabClick} />
    </div>
  );
};

export default DashboardSideBar;
