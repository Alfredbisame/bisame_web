import React from 'react';
import BottomNavigationDemo from '../components/BottomNavigation/BottomNavigationDemo';
import { BottomNavigation } from '../components/BottomNavigation';

export default function BottomNavDemoPage() {
  return (
    <div className="bg-white min-h-screen p-4 sm:p-6 flex flex-col">
      <div className="flex-1 overflow-auto">
        <BottomNavigationDemo />
      </div>
      <div className="flex justify-center mt-8">
        <BottomNavigation />
      </div>
    </div>
  );
} 