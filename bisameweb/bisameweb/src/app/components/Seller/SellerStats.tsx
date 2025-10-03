'use client';
import React from 'react';
import { FaAd, FaCheckCircle, FaArrowUp, FaArrowDown } from 'react-icons/fa';

interface SellerStatsProps {
  totalAds: number;
  activeAds: number;
  memberSince?: string;
  location?: string;
  className?: string;
   phoneNumber?: string;
  showTrends?: boolean;
  trends?: {
    totalAds?: number;
    activeAds?: number;
  };
}

const SellerStats: React.FC<SellerStatsProps> = ({
  totalAds,
  activeAds,
  memberSince,
  location,
  className = '',
  showTrends = false,
  trends
}) => {
  const formatNumber = (num: number): string => {
    if (num < 1000) return num.toString();
    if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
    return `${(num / 1000000).toFixed(1)}M`;
  };

  const formatTrend = (trend: number | undefined): string => {
    if (trend === undefined) return '';
    const sign = trend >= 0 ? '+' : '';
    return `${sign}${trend}%`;
  };

  const getTrendColor = (trend: number | undefined): string => {
    if (trend === undefined) return 'text-gray-500';
    if (trend > 0) return 'text-green-500';
    if (trend < 0) return 'text-red-500';
    return 'text-gray-500';
  };

  const getTrendIcon = (trend: number | undefined) => {
    if (trend === undefined) return null;
    return trend > 0 ? FaArrowUp : trend < 0 ? FaArrowDown : null;
  };

  const stats = [
    {
      id: 'totalAds',
      icon: FaAd,
      value: totalAds,
      label: 'Total Ads',
      bgColor: 'bg-gradient-to-br from-orange-100 to-orange-200',
      iconBg: 'bg-orange-600',
      iconColor: 'text-white',
      borderColor: 'border-orange-300',
      hoverShadow: 'hover:shadow-orange-200',
      trend: trends?.totalAds
    },
    {
      id: 'activeAds',
      icon: FaCheckCircle,
      value: activeAds,
      label: 'Active Ads',
      bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
      iconBg: 'bg-green-500',
      iconColor: 'text-white',
      borderColor: 'border-green-200',
      hoverShadow: 'hover:shadow-green-100',
      trend: trends?.activeAds
    }
  ];

  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          const TrendIcon = getTrendIcon(stat.trend);
          
          return (
            <div
              key={stat.id}
              className={`
                group relative overflow-hidden
                ${stat.bgColor} ${stat.borderColor} ${stat.hoverShadow}
                rounded-xl border-2 p-4 sm:p-6
                transform transition-all duration-300 ease-in-out
                hover:scale-105 hover:shadow-xl
                cursor-pointer
              `}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 opacity-10 transform translate-x-6 -translate-y-6">
                <IconComponent className="w-full h-full" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`
                  inline-flex items-center justify-center
                  w-12 h-12 sm:w-14 sm:h-14
                  ${stat.iconBg} rounded-xl mb-3 sm:mb-4
                  shadow-lg transform transition-transform duration-300
                  group-hover:scale-110 group-hover:rotate-3
                `}>
                  <IconComponent className={`w-6 h-6 sm:w-7 sm:h-7 ${stat.iconColor}`} />
                </div>

                {/* Value and trend */}
                <div className="flex items-center justify-between mb-2">
                  <div className="font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
                    {formatNumber(stat.value)}
                  </div>
                  {showTrends && TrendIcon && (
                    <div className={`
                      flex items-center space-x-1 text-xs sm:text-sm font-medium
                      ${getTrendColor(stat.trend)}
                    `}>
                      <TrendIcon className="w-3 h-3" />
                      <span>{formatTrend(stat.trend)}</span>
                    </div>
                  )}
                </div>

                {/* Label */}
                <div className="text-sm sm:text-base font-medium text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </div>
                
                {/* Progress indicator */}
                <div className="mt-3 w-full bg-white bg-opacity-50 rounded-full h-1">
                  <div 
                    className={`h-1 rounded-full ${stat.iconBg} transition-all duration-1000 ease-out`}
                    style={{ 
                      width: `${Math.min((stat.value / Math.max(totalAds, 1)) * 100, 100)}%` 
                    }}
                  />
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-white bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-xl" />
            </div>
          );
        })}
      </div>

      {/* Additional Info Section */}
      {(memberSince || location) && (
        <div className="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
            {memberSince && (
              <div className="font-medium">
                Member Since: <span className="font-semibold">{memberSince}</span>
              </div>
            )}
            {location && (
              <div className="font-medium">
                Location: <span className="font-semibold">{location}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerStats;


// 'use client';
// import React from 'react';
// import { FaAd, FaUsers, FaUserFriends, FaArrowUp, FaArrowDown } from 'react-icons/fa';

// interface SellerStatsProps {
//   totalAds: number;
//   followers: number;
//   following: number;
//   className?: string;
//   showTrends?: boolean;
//   trends?: {
//     totalAds: number;
//     followers: number;
//     following: number;
//   };
// }

// const SellerStats: React.FC<SellerStatsProps> = ({
//   totalAds,
//   followers,
//   following,
//   className = '',
//   showTrends = false,
//   trends
// }) => {
//   const formatNumber = (num: number): string => {
//     if (num < 1000) return num.toString();
//     if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
//     return `${(num / 1000000).toFixed(1)}M`;
//   };

//   const formatTrend = (trend: number): string => {
//     const sign = trend >= 0 ? '+' : '';
//     return `${sign}${trend}%`;
//   };

//   const getTrendColor = (trend: number): string => {
//     if (trend > 0) return 'text-green-500';
//     if (trend < 0) return 'text-red-500';
//     return 'text-gray-500';
//   };

//   const getTrendIcon = (trend: number) => {
//     if (trend > 0) return FaArrowUp;
//     if (trend < 0) return FaArrowDown;
//     return null;
//   };

//   const stats = [
//     {
//       id: 'totalAds',
//       icon: FaAd,
//       value: totalAds,
//       label: 'Total Ads',
//       bgColor: 'bg-gradient-to-br from-orange-100 to-orange-200',
//       iconBg: 'bg-orange-600',
//       iconColor: 'text-white',
//       borderColor: 'border-orange-300',
//       hoverShadow: 'hover:shadow-orange-200',
//       trend: trends?.totalAds || 0
//     },
//     {
//       id: 'followers',
//       icon: FaUsers,
//       value: followers,
//       label: 'Followers',
//       bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
//       iconBg: 'bg-blue-500',
//       iconColor: 'text-white',
//       borderColor: 'border-blue-200',
//       hoverShadow: 'hover:shadow-blue-100',
//       trend: trends?.followers || 0
//     },
//     {
//       id: 'following',
//       icon: FaUserFriends,
//       value: following,
//       label: 'Following',
//       bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
//       iconBg: 'bg-green-500',
//       iconColor: 'text-white',
//       borderColor: 'border-green-200',
//       hoverShadow: 'hover:shadow-green-100',
//       trend: trends?.following || 0
//     }
//   ];

//   return (
//     <div className={`w-full ${className}`}>
//       {/* Mobile: Single column, Tablet: 2 columns, Desktop: 3 columns */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//         {stats.map((stat) => {
//           const IconComponent = stat.icon;
//           const TrendIcon = getTrendIcon(stat.trend);
          
//           return (
//             <div
//               key={stat.id}
//               className={`
//                 group relative overflow-hidden
//                 ${stat.bgColor} ${stat.borderColor} ${stat.hoverShadow}
//                 rounded-xl border-2 p-4 sm:p-6
//                 transform transition-all duration-300 ease-in-out
//                 hover:scale-105 hover:shadow-xl
//                 cursor-pointer
//               `}
//             >
//               {/* Background decoration */}
//               <div className="absolute top-0 right-0 w-20 h-20 opacity-10 transform translate-x-6 -translate-y-6">
//                 <IconComponent className="w-full h-full" />
//               </div>

//               {/* Content */}
//               <div className="relative z-10">
//                 {/* Icon */}
//                 <div className={`
//                   inline-flex items-center justify-center
//                   w-12 h-12 sm:w-14 sm:h-14
//                   ${stat.iconBg} rounded-xl mb-3 sm:mb-4
//                   shadow-lg transform transition-transform duration-300
//                   group-hover:scale-110 group-hover:rotate-3
//                 `}>
//                   <IconComponent className={`w-6 h-6 sm:w-7 sm:h-7 ${stat.iconColor}`} />
//                 </div>

//                 {/* Value and trend */}
//                 <div className="flex items-center justify-between mb-2">
//                   <div className="font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight">
//                     {formatNumber(stat.value)}
//                   </div>
//                   {showTrends && TrendIcon && (
//                     <div className={`
//                       flex items-center space-x-1 text-xs sm:text-sm font-medium
//                       ${getTrendColor(stat.trend)}
//                     `}>
//                       <TrendIcon className="w-3 h-3" />
//                       <span>{formatTrend(stat.trend)}</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Label */}
//                 <div className="text-sm sm:text-base font-medium text-gray-600 uppercase tracking-wide">
//                   {stat.label}
//                 </div>

//                 {/* Progress indicator (optional visual enhancement) */}
//                 <div className="mt-3 w-full bg-white bg-opacity-50 rounded-full h-1">
//                   <div 
//                     className={`h-1 rounded-full ${stat.iconBg} transition-all duration-1000 ease-out`}
//                     style={{ 
//                       width: `${Math.min((stat.value / Math.max(totalAds, followers, following)) * 100, 100)}%` 
//                     }}
//                   />
//                 </div>
//               </div>

//               {/* Hover effect overlay */}
//               <div className="absolute inset-0 bg-white bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-xl" />
//             </div>
//           );
//         })}
//       </div>

//       {/* Summary section for larger screens */}
//       {/* <div className="hidden lg:block mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
//         <div className="flex items-center justify-between text-sm text-gray-600">
//           <span className="font-medium">Total Engagement</span>
//           <span className="font-semibold text-gray-900">
//             {formatNumber(totalAds + followers + following)} interactions
//           </span>
//         </div>
//         {showTrends && trends && (
//           <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
//             <span>Overall Growth</span>
//             <div className="flex items-center space-x-1">
//               {(() => {
//                 const avgTrend = Math.round((trends.totalAds + trends.followers + trends.following) / 3);
//                 const AvgTrendIcon = getTrendIcon(avgTrend);
//                 return (
//                   <>
//                     {AvgTrendIcon && <AvgTrendIcon className={`w-3 h-3 ${getTrendColor(avgTrend)}`} />}
//                     <span className={`font-medium ${getTrendColor(avgTrend)}`}>
//                       {formatTrend(avgTrend)} this month
//                     </span>
//                   </>
//                 );
//               })()}
//             </div>
//           </div>
//         )}
//       </div> */}
//     </div>
//   );
// };

// export default SellerStats;
