import React, { useState, useEffect } from 'react';
import { FaPhone, FaWhatsapp, FaSpinner } from 'react-icons/fa';
import { useSellerData } from '../ProductDetails/hooks/useSellerData';

interface CallSellerProps {
  phoneNumber?: string;
  sellerName?: string;
  onCall?: () => void;
  className?: string;
  isOnline?: boolean;
  lastSeen?: string;
  // Optional sellerId prop, if not provided will get from localStorage
  sellerId?: string;
}

const CallSeller: React.FC<CallSellerProps> = ({
  phoneNumber: propPhoneNumber,
  sellerName: propSellerName,
  onCall,
  className = '',
  // isOnline = false,
  // lastSeen,
  sellerId: propSellerId
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState<'call' | 'whatsapp' | null>(null);
  const [currentSellerId, setCurrentSellerId] = useState<string | null>(null);

  // Get seller ID from localStorage if not provided as prop
  useEffect(() => {
    const sellerId = propSellerId || localStorage.getItem('currentSellerId');
    setCurrentSellerId(sellerId);
  }, [propSellerId]);
  
  // Fetch seller data using the hook
  const { sellerStats, isLoading: isSellerDataLoading } = useSellerData(currentSellerId || undefined);
  
  // Use prop values if provided, otherwise use fetched data
  const phoneNumber = propPhoneNumber || sellerStats?.upgrade;
  const sellerName = propSellerName || sellerStats?.name || 'Seller';

  const handleCall = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    setLoadingAction('call');
    
    try {
      if (onCall) {
        await onCall();
      } else if (phoneNumber) {
        await new Promise(resolve => setTimeout(resolve, 500));
        window.location.href = `tel:${phoneNumber}`;
      }
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
    }
  };

  const handleWhatsApp = async () => {
    if (isLoading || !phoneNumber) return;
    
    setIsLoading(true);
    setLoadingAction('whatsapp');
    
    try {
      const message = `Hi ${sellerName}, I'm interested in your products on Bisame.`;
      const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
      const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
      
      await new Promise(resolve => setTimeout(resolve, 300));
      window.open(whatsappUrl, '_blank');
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
    }
  };

  const isDisabled = !phoneNumber || isSellerDataLoading;

  // Show loading state while fetching seller data
  if (isSellerDataLoading) {
    return (
      <div className={`w-full ${className}`}>
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center justify-center px-6 py-4 bg-gray-200 rounded-lg animate-pulse">
              <FaSpinner className="w-5 h-5 animate-spin text-gray-400" />
              <span className="ml-2 text-gray-500">Loading...</span>
            </div>
            <div className="flex items-center justify-center px-6 py-4 bg-gray-200 rounded-lg animate-pulse">
              <FaSpinner className="w-5 h-5 animate-spin text-gray-400" />
              <span className="ml-2 text-gray-500">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Contact Buttons */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Call Button */}
          <button
            onClick={handleCall}
            disabled={isDisabled || isLoading}
            className={`
              group relative overflow-hidden flex items-center justify-center space-x-3 px-6 py-4
              bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800
              text-white font-semibold rounded-lg transition-all duration-300
              transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${loadingAction === 'call' ? 'animate-pulse' : ''}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex items-center space-x-3">
              {loadingAction === 'call' ? (
                <FaSpinner className="w-5 h-5 animate-spin" />
              ) : (
                <div className="p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                  <FaPhone className="w-4 h-4" />
                </div>
              )}
              <span className="text-sm sm:text-base">
                {loadingAction === 'call' ? 'Connecting...' : 'Call Now'}
              </span>
            </div>
          </button>

          {/* WhatsApp Button */}
          <button
            onClick={handleWhatsApp}
            disabled={isDisabled || isLoading}
            className={`
              group relative overflow-hidden flex items-center justify-center space-x-3 px-6 py-4
              bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700
              text-white font-semibold rounded-lg transition-all duration-300
              transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-500/30
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
              ${loadingAction === 'whatsapp' ? 'animate-pulse' : ''}
            `}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 flex items-center space-x-3">
              {loadingAction === 'whatsapp' ? (
                <FaSpinner className="w-5 h-5 animate-spin" />
              ) : (
                <div className="p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
              )}
              <span className="text-sm sm:text-base">
                {loadingAction === 'whatsapp' ? 'Opening...' : 'WhatsApp'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* No Contact Info State */}
      {/* {!phoneNumber && !isSellerDataLoading && (
        <div className="p-6 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 mt-4">
          <div className="w-12 h-12 mx-auto mb-3 bg-gray-200 rounded-full flex items-center justify-center">
            <FaPhone className="w-5 h-5 text-gray-400" />
          </div>
          <h3 className="text-sm font-medium text-gray-700 mb-1">No Contact Information</h3>
          <p className="text-xs text-gray-500">Contact details are not available for this seller</p>
        </div>
      )} */}
    </div>
  );
};

export default CallSeller;




// import React, { useState } from 'react';
// import { FaPhone, FaWhatsapp, FaSpinner } from 'react-icons/fa';

// interface CallSellerProps {
//   phoneNumber?: string;
//   sellerName?: string;
//   onCall?: () => void;
//   className?: string;
//   isOnline?: boolean;
//   lastSeen?: string;
// }

// const CallSeller: React.FC<CallSellerProps> = ({
//   phoneNumber,
//   sellerName = 'Seller',
//   onCall,
//   className = '',
//   isOnline = false,
//   lastSeen
// }) => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [loadingAction, setLoadingAction] = useState<'call' | 'whatsapp' | null>(null);

//   const handleCall = async () => {
//     if (isLoading) return;
    
//     setIsLoading(true);
//     setLoadingAction('call');
    
//     try {
//       if (onCall) {
//         await onCall();
//       } else if (phoneNumber) {
//         await new Promise(resolve => setTimeout(resolve, 500));
//         window.location.href = `tel:${phoneNumber}`;
//       }
//     } finally {
//       setIsLoading(false);
//       setLoadingAction(null);
//     }
//   };

//   const handleWhatsApp = async () => {
//     if (isLoading || !phoneNumber) return;
    
//     setIsLoading(true);
//     setLoadingAction('whatsapp');
    
//     try {
//       const message = `Hi ${sellerName}, I'm interested in your products on Bisame.`;
//       const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
//       const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
      
//       await new Promise(resolve => setTimeout(resolve, 300));
//       window.open(whatsappUrl, '_blank');
//     } finally {
//       setIsLoading(false);
//       setLoadingAction(null);
//     }
//   };

//   const isDisabled = !phoneNumber;

//   return (
//     <div className={`w-full ${className}`}>
//       {/* Seller Status */}
//       {phoneNumber && (
//         <div className="mb-4 p-3 ">
//           {/* <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
//               <span className="text-sm font-medium text-gray-700">{sellerName}</span>
//             </div>
//             <div className="text-xs text-gray-500">
//               {isOnline ? 'Online now' : lastSeen ? `Last seen ${lastSeen}` : 'Offline'}
//             </div>
//           </div> */}
//         </div>
//       )}

//       {/* Contact Buttons */}
//       <div className="space-y-3">
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {/* Call Button */}
//           <button
//             onClick={handleCall}
//             disabled={isDisabled || isLoading}
//             className={`
//               group relative overflow-hidden flex items-center justify-center space-x-3 px-6 py-4
//               bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800
//               text-white font-semibold rounded-lg transition-all duration-300
//               transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/30
//               disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
//               ${loadingAction === 'call' ? 'animate-pulse' : ''}
//             `}
//           >
//             <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative z-10 flex items-center space-x-3">
//               {loadingAction === 'call' ? (
//                 <FaSpinner className="w-5 h-5 animate-spin" />
//               ) : (
//                 <div className="p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
//                   <FaPhone className="w-4 h-4" />
//                 </div>
//               )}
//               <span className="text-sm sm:text-base">
//                 {loadingAction === 'call' ? 'Connecting...' : 'Call Now'}
//               </span>
//             </div>
//           </button>

//           {/* WhatsApp Button */}
//           <button
//             onClick={handleWhatsApp}
//             disabled={isDisabled || isLoading}
//             className={`
//               group relative overflow-hidden flex items-center justify-center space-x-3 px-6 py-4
//               bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700
//               text-white font-semibold rounded-lg transition-all duration-300
//               transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-500/30
//               disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
//               ${loadingAction === 'whatsapp' ? 'animate-pulse' : ''}
//             `}
//           >
//             <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//             <div className="relative z-10 flex items-center space-x-3">
//               {loadingAction === 'whatsapp' ? (
//                 <FaSpinner className="w-5 h-5 animate-spin" />
//               ) : (
//                 <div className="p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
//                   <FaWhatsapp className="w-4 h-4" />
//                 </div>
//               )}
//               <span className="text-sm sm:text-base">
//                 {loadingAction === 'whatsapp' ? 'Opening...' : 'WhatsApp'}
//               </span>
//             </div>
//           </button>
//         </div>
//       </div>
      
//       {/* Contact Info */}
//       {phoneNumber && (
//         <div className="mt-4 p-3 ">
//           {/* <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
//               <span className="text-xs text-gray-600 font-medium">Direct Contact</span>
//             </div>
//             <span className="text-sm font-mono text-gray-800 bg-white px-2 py-1 rounded border">
//               {phoneNumber}
//             </span>
//           </div> */}
//         </div>
//       )}
      
//       {/* No Contact Info State */}
//       {!phoneNumber && (
//         <div className="p-6 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
//           <div className="w-12 h-12 mx-auto mb-3 bg-gray-200 rounded-full flex items-center justify-center">
//             <FaPhone className="w-5 h-5 text-gray-400" />
//           </div>
//           <h3 className="text-sm font-medium text-gray-700 mb-1">No Contact Information</h3>
//           <p className="text-xs text-gray-500">Contact details are not available for this seller</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CallSeller;