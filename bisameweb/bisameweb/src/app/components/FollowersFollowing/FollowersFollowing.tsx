"use client";
import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import { useFollowersData } from './useFollowersData';
import { FollowerUser } from './types';

type TabType = 'followers' | 'following';

const FollowersFollowing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('followers');
  const { data, loading, error, mutate } = useFollowersData();

  // Debug log to inspect API response
  console.log('Followers API response:', data);

  const handleFollowToggle = async (profileId: string, currentlyFollowing: boolean) => {
    return new Promise<void>(async (resolve) => {
      // TODO: Implement actual follow/unfollow API call
      setTimeout(async () => {
        console.log(`${currentlyFollowing ? 'Unfollowing' : 'Following'} user: ${profileId}`);
        if (mutate) await mutate(); // Refetch data after follow/unfollow
        resolve();
      }, 1000);
    });
  };

  // Transform API data to match the Profile interface
  const transformUserToProfile = (user: FollowerUser) => ({
    id: user.userid,
    user_id: user.userid, // for follow action
    name: user.name,
    title: user.status || 'User',
    avatar: user.profile || '/follow.png',
    isFollowing: activeTab === 'following',
  });

  const followers = data?.follows?.map(transformUserToProfile) || [];
  const following = data?.following?.map(transformUserToProfile) || [];
  const currentProfiles = activeTab === 'followers' ? followers : following;

  if (loading) {
    return (
      <div className="bg-white flex items-center justify-center p-6 mt-6">
        <div className="max-w-7xl w-full border border-gray-200 rounded-md shadow-sm">
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading followers...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white flex items-center justify-center p-6 mt-6">
        <div className="max-w-7xl w-full border border-gray-200 rounded-md shadow-sm">
          <div className="p-8 text-center">
            <div className="text-red-500 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error loading data</h3>
            <p className="text-gray-500">{error}</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-white flex items-center justify-center p-6 mt-6">
      <div className="max-w-7xl w-full border border-gray-200 rounded-md shadow-sm">
        {/* Tab Navigation */}
        <div
          className="border-b border-gray-200 flex text-sm font-normal text-gray-600 select-none relative"
          role="tablist"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'followers'}
            aria-controls="followersPanel"
            className={`flex-1 py-4 px-2 relative transition-all duration-300 ease-in-out ${
              activeTab === 'followers'
                ? 'text-black font-semibold'
                : 'hover:text-gray-900 hover:bg-gray-50'
            }`}
            type="button"
            onClick={() => setActiveTab('followers')}
          >
            <span className="relative z-10">
              FOLLOWERS ({followers.length})
            </span>
            {/* Active indicator */}
            {activeTab === 'followers' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-orange-500 rounded-full transition-all duration-300 ease-in-out w-16 sm:w-20 md:w-24"></div>
            )}
          </button>
          
          <button
            role="tab"
            aria-selected={activeTab === 'following'}
            aria-controls="followingPanel"
            className={`flex-1 py-4 px-2 relative transition-all duration-300 ease-in-out ${
              activeTab === 'following'
                ? 'text-black font-semibold'
                : 'hover:text-gray-900 hover:bg-gray-50'
            }`}
            type="button"
            onClick={() => setActiveTab('following')}
          >
            <span className="relative z-10">
              FOLLOWING ({following.length})
            </span>
            {/* Active indicator */}
            {activeTab === 'following' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-orange-500 rounded-full transition-all duration-300 ease-in-out w-16 sm:w-20 md:w-24"></div>
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div
          className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 transition-all duration-300 ease-in-out"
          role="tabpanel"
          tabIndex={0}
        >
          {currentProfiles.length > 0 ? (
            currentProfiles.map((profile, index) => (
              <div
                key={`${profile.id}-${activeTab}-${index}`}
                className="animate-fadeIn"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <ProfileCard
                  id={profile.id}
                  name={profile.name}
                  title={profile.title}
                  avatar={profile.avatar}
                  isFollowing={profile.isFollowing}
                  onFollowToggle={handleFollowToggle}
                  followingId={profile.user_id} // <-- pass user_id for follow
                  mutate={mutate}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 animate-fadeIn">
              <div className="text-gray-400 mb-4">
                <svg
                  className="mx-auto h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No {activeTab} yet
              </h3>
              <p className="text-gray-500">
                {activeTab === 'followers' 
                  ? "You don't have any followers yet. Share your profile to get started!"
                  : "You're not following anyone yet. Discover and follow interesting people!"
                }
              </p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FollowersFollowing;
