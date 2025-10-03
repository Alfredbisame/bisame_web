import React from 'react';
import Views from './Views';
import Follow from './Follow';
import SaveIcon from './SaveIcon';
import { useFollowersData } from '../FollowersFollowing/useFollowersData';

interface ViewsAndFollowProps {
  views: number;
  userId: string;
  isFollowing?: boolean;
  onFollowToggle?: () => void;
  className?: string;
}

const ViewsAndFollow: React.FC<ViewsAndFollowProps> = ({
  views,
  userId,
  isFollowing: isFollowingProp = false,
  onFollowToggle,
  className = ''
}) => {
  const { data, loading } = useFollowersData();
  // Check if the seller is in the current user's following list
  const isFollowing = React.useMemo(() => {
    if (typeof isFollowingProp === 'boolean' && isFollowingProp) return true;
    if (!data || !data.following) return false;
    return data.following.some((user) => user.userid === userId);
  }, [data, userId, isFollowingProp]);

  return (
    <div className={`flex items-center justify-start space-x-8 p-2 mb-3 transition-all duration-300 ${className}`}>
      {/* Views Section */}
      <Views />
      
      {/* Save icon */}
      <SaveIcon />
      
      {/* Follow Button */}
      <Follow 
        userId={userId}
        isFollowing={isFollowing}
        onFollowToggle={onFollowToggle}
      />
    </div>
  );
};

export default ViewsAndFollow;



// import React, { useState } from 'react';
// import { FaEye, FaUserPlus, FaUserCheck } from 'react-icons/fa';

// interface ViewsAndFollowProps {
//   views: number;
//   isFollowing?: boolean;
//   onFollowToggle?: () => void;
//   className?: string;
// }

// const ViewsAndFollow: React.FC<ViewsAndFollowProps> = ({
//   views,
//   isFollowing = false,
//   onFollowToggle,
//   className = ''
// }) => {
//   const [isHovered, setIsHovered] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   // Format views count
//   const formatViews = (count: number): string => {
//     if (count < 1000) return count.toString();
//     if (count < 1000000) return `${(count / 1000).toFixed(1)}K`;
//     return `${(count / 1000000).toFixed(1)}M`;
//   };

//   const handleFollowClick = async () => {
//     if (isLoading) return;
    
//     setIsLoading(true);
//     try {
//       await onFollowToggle?.();
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className={`flex items-center justify-between p-2 mb-3 transition-all duration-300 ${className}`}>
//       {/* Views Section */}
//       <div className="flex items-center space-x-4">
//         <div className="flex items-center justify-center w-10 h-10 bg-blue-50 rounded-full">
//           <FaEye className="w-4 h-4 text-orange-500" />
//         </div>
//         <div className="flex flex-col">
//           <span className="text-lg font-semibold text-gray-900">
//             {formatViews(views)}
//           </span>
//           <span className="text-sm text-gray-500">
//             {views === 1 ? 'View' : 'Views'}
//           </span>
//         </div>
//       </div>

//       {/* Follow Button */}
//       <button
//         onClick={handleFollowClick}
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//         disabled={isLoading}
//         className={`
//           flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm
//           transition-all duration-300 transform hover:scale-105 active:scale-95
//           focus:outline-none focus:ring-2 focus:ring-offset-2
//           ${isFollowing
//             ? 'bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500'
//             : 'bg-blue-700 text-white hover:bg-blue-800 focus:ring-blue-600'
//           }
//           ${isLoading ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
//         `}
//       >
//         {isLoading ? (
//           <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//         ) : (
//           <>
//             {isFollowing ? (
//               <FaUserCheck className="w-4 h-4" />
//             ) : (
//               <FaUserPlus className="w-4 h-4" />
//             )}
//           </>
//         )}
//         <span className="font-medium">
//           {isLoading ? 'Loading...' : isFollowing ? 'Following' : 'Follow'}
//         </span>
//       </button>
//     </div>
//   );
// };

// export default ViewsAndFollow;
