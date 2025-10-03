'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import BottomNavItem from './BottomNavItem';
import { TbCategory2, TbHomeRibbon } from 'react-icons/tb';
import { GoPlusCircle } from 'react-icons/go';
import { TiMessages } from "react-icons/ti";
import { LuUserCheck } from "react-icons/lu";
import { IconType } from 'react-icons';

interface NavigationItem {
  id: string;
  icon: IconType;
  label: string;
  href?: string;
  onClick?: () => void;
}

interface BottomNavigationProps {
  className?: string;
  items?: NavigationItem[];
  defaultActive?: string;
}

const BottomNavigation: React.FC<BottomNavigationProps> = ({
  className = '',
  items,
  defaultActive = 'home'
}) => {
  const [activeItem, setActiveItem] = useState(defaultActive);
  const router = useRouter();

  const defaultItems: NavigationItem[] = [
    {
      id: 'home',
      icon: TbHomeRibbon    ,
      label: 'Home',
      href: '/',
      onClick: () => {
        setActiveItem('home');
        router.push('/');
      }
    },
    {
      id: 'categories',
      icon: TbCategory2 ,
      label: 'Categories',
      href: '/categories',
      onClick: () => {
        setActiveItem('categories');
        router.push('/categories');
      }
    },
    {
      id: 'post',
      icon: GoPlusCircle ,
      label: 'Post',
      onClick: () => setActiveItem('post')
    },
    {
      id: 'messages',
      icon: TiMessages,
      label: 'Messages',
      onClick: () => setActiveItem('messages')
    },
    {
      id: 'my-bisame',
      icon: LuUserCheck,
      label: 'My Bisame',
      onClick: () => setActiveItem('my-bisame')
    }
  ];

  const navigationItems = items || defaultItems;

  const handleItemClick = (item: NavigationItem) => {
    if (item.onClick) {
      item.onClick();
    }
    setActiveItem(item.id);
  };

  return (
    <nav
      className={`w-full max-w-sm sm:max-w-md bg-gradient-to-r from-blue-900 to-blue-800 rounded-3xl p-3 sm:p-4 flex justify-between items-center shadow-[0_0_20px_#2563eb] mx-auto md:hidden lg:hidden xl:hidden ${className}`}
    >
      {navigationItems.map((item) => (
        <BottomNavItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          isActive={activeItem === item.id}
          href={item.href}
          onClick={() => handleItemClick(item)}
        />
      ))}
    </nav>
  );
};

export default BottomNavigation; 