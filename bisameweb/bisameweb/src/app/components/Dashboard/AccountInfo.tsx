import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useDashboardData } from './useDashboardData';
import { useState } from 'react';

const AccountInfo = () => {
  const router = useRouter();
  const { data, loading } = useDashboardData();

  // Fallbacks
  const name = data?.info?.name || 'Bisame User';
  const email = data?.info?.email || '';
  const phone = data?.info?.phone || '+1-202-555-0118';
  const profile = data?.info?.profile || '/user.png';

  // Optionally handle image error
  const [imgSrc, setImgSrc] = useState(profile);

  const handleEditAccount = () => {
    router.push('/dashboard/settings');
  };

  return (
    <div className="p-4 rounded-lg">
      <h2 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200 text-blue-500">
        ACCOUNT INFO
      </h2>
      <div className="mb-4">
        <div className="flex items-center mb-4">
          {loading ? (
            <div className="w-16 h-16 rounded-full bg-gray-300 animate-pulse mr-4 border-2 border-orange-500" />
          ) : (
            <Image
              src={imgSrc}
              alt={`Profile picture of ${name}`}
              width={60}
              height={60}
              className="w-16 h-16 rounded-full mr-4 border-2 border-orange-500"
              onError={() => setImgSrc('/user.png')}
            />
          )}
          <p className="font-semibold text-gray-800">
            {loading ? <span className="bg-gray-200 rounded w-24 h-5 inline-block animate-pulse" /> : name}
          </p>
        </div>
        <div className="ml-2 space-y-2">
          {/* Only show email if present and not loading */}
          {!loading && email && (
            <p className="text-gray-600">
              <span className="font-medium text-blue-500">Email:</span> {email}
            </p>
          )}
          {loading ? (
            <p className="text-gray-600">
              <span className="font-medium text-blue-500">Phone:</span> <span className="bg-gray-200 rounded w-24 h-4 inline-block animate-pulse" />
            </p>
          ) : (
            <p className="text-gray-600">
              <span className="font-medium text-blue-500">Phone:</span> {phone}
            </p>
          )}
          <button 
            onClick={handleEditAccount}
            className="border-2 border-blue-500 text-blue-500 px-6 py-2
                       rounded-lg mt-4 hover:bg-blue-500 hover:text-white
                       transition-all duration-300 ease-in-out font-medium
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            EDIT ACCOUNT
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountInfo;
