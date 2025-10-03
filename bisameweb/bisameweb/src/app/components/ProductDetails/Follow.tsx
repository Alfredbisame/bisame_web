import React, { useState } from 'react';
import { FaUserPlus, FaUserCheck } from 'react-icons/fa';
import { useFollows } from '../FollowersFollowing/useFollows';
import { toast } from 'react-hot-toast';

interface FollowProps {
  userId: string;
  isFollowing?: boolean;
  onFollowToggle?: () => void;
  className?: string;
}

const Follow: React.FC<FollowProps> = ({
  userId,
  isFollowing = false,
  onFollowToggle,
  className = ''
}) => {
  const [_isHovered, setIsHovered] = useState(false);
  const { follow, loading, error } = useFollows();
  const [isLoading, setIsLoading] = useState(false);
  const [localFollowing, setLocalFollowing] = useState(isFollowing);

  const handleFollowClick = async () => {
    if (isLoading || loading) return;
    setIsLoading(true);
    try {
      const result = await follow(userId);
      if (result && result.success) {
        setLocalFollowing(true);
        toast.success(result.message || 'Followed successfully!');
        onFollowToggle?.();
      } else {
        toast.error(result?.message || 'Failed to follow user');
      }
    } catch (err: any) {
      toast.error(err?.message || 'Failed to follow user');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleFollowClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={isLoading || loading}
      className={`
        flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm
        transition-all duration-300 transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-offset-2
        ${(localFollowing || isFollowing)
          ? 'bg-orange-50 text-orange-600 border-2 border-orange-500 hover:bg-orange-100 focus:ring-orange-500'
          : 'bg-white text-blue-700 border-2 border-blue-600 hover:bg-blue-50 focus:ring-blue-500'
        }
        ${(isLoading || loading) ? 'opacity-75 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {(isLoading || loading) ? (
        <div className={`w-4 h-4 border-2 rounded-full animate-spin ${
          (localFollowing || isFollowing)
            ? 'border-orange-600 border-t-transparent'
            : 'border-blue-700 border-t-transparent'
        }`} />
      ) : (
        <>
          {(localFollowing || isFollowing) ? (
            <FaUserCheck className="w-4 h-4" />
          ) : (
            <FaUserPlus className="w-4 h-4" />
          )}
        </>
      )}
      <span className="font-medium">
        {(isLoading || loading) ? 'Loading...' : (localFollowing || isFollowing) ? 'Following' : 'Follow'}
      </span>
    </button>
  );
};

export default Follow;
