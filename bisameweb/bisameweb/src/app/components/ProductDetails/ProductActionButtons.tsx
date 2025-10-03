"use client";
import { FC, useState } from 'react';
import { useRouter } from 'next/navigation';
import MessageBoxModal from '../MessageBox/MessageBoxModal';

interface ProductActionButtonsProps {
  onChatClick?: () => void;
  onCallClick?: () => void;
  onTradeAssuranceClick?: () => void;
  phoneNumber?: string;
  className?: string;
  productTitle?: string;
  sellerId?: string;
  sellerName?: string;
}

const ProductActionButtons: FC<ProductActionButtonsProps> = ({
  onChatClick,
  onCallClick,
  onTradeAssuranceClick,
  phoneNumber,
  className = "",
  productTitle,
  sellerId,
  sellerName
}) => {
  const router = useRouter();
  const [showPhoneNumber, setShowPhoneNumber] = useState(false);
   const [, setIsMessagesOpen] = useState(false);
   const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);

  const openMessages = () => setIsMessagesOpen(true);
  
    const handleChatClick = () => {
    if (onChatClick) {
      setIsMessageBoxOpen(true)
      onChatClick();
    } else {
      // Open the messages modal
      openMessages();
      
      // Optional: You could also create a new conversation here
      // or navigate to an existing one based on sellerId
      console.log('Opening chat for:', {
        productTitle,
        sellerId,
        sellerName
      });
    }
  };
    
    const handleSendMessage = async (message: string) => {
    // Simulate API call
    console.log('Sending message:', message);
    
    // Add your message sending logic here
    // e.g., API call to send message
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Message sent successfully!');
  };
  

  const handleCallClick = () => {
    if (onCallClick) {
      onCallClick();
    } else if (phoneNumber) {
      setShowPhoneNumber(!showPhoneNumber);
      // Default call behavior - open phone dialer
      // window.location.href = `tel:${phoneNumber}`;
    } else {
      console.log('No phone number available');
    }
  };
  
  
  const handleTradeAssuranceClick = () => {
    if (onTradeAssuranceClick) {
      router.push('/product_detail_trade_assurance');
      onTradeAssuranceClick();
    } else {
      // Navigate to trade assurance page
      router.push('/product_detail_trade_assurance');
    }
  };
  
  
  return (
    <>
    <div className={`flex mt-6 space-x-2 sm:space-x-4 ${className}`}>
      <button 
        onClick={handleChatClick}
        className="bg-orange-500 text-white px-3 sm:px-6 py-2 rounded hover:bg-orange-600 transition-colors flex-1 text-sm sm:text-base font-medium"
      >
        CHAT
      </button>
      
      <button 
        onClick={handleCallClick}
        className="border-2 border-orange-500 text-orange-500 px-3 sm:px-6 py-2 rounded hover:bg-orange-50 transition-all duration-300 flex-1 text-sm sm:text-base font-medium relative overflow-hidden min-h-[44px]"
        disabled={!phoneNumber}
      >
        <div className="relative w-full h-full">
          {/* CALL NOW text - visible by default, hidden when showing phone number */}
          <div 
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out ${
              showPhoneNumber 
                ? 'opacity-0 invisible transform translate-x-full' 
                : 'opacity-100 visible transform translate-x-0'
            }`}
          >
            CALL NOW
          </div>
          
          {/* Phone number - hidden by default, visible when toggled */}
          <div 
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out ${
              showPhoneNumber 
                ? 'opacity-100 visible transform translate-x-0' 
                : 'opacity-0 invisible transform translate-x-full'
            }`}
          >
            {phoneNumber || 'N/A'}
          </div>
        </div>
      </button>
      
      <button 
        onClick={handleTradeAssuranceClick}
        className="bg-blue-800 text-white px-1 sm:px-3 py-2 rounded hover:bg-blue-900 transition-colors flex-1 font-medium text-center min-h-[44px] flex items-center justify-center overflow-hidden"
      >
        <span
          className="text-xs leading-tight sm:text-sm sm:leading-tight lg:text-base lg:leading-normal"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}
        >
          Bisame Trade Assurance
        </span>
      </button>
    </div>
    
     <MessageBoxModal
        isOpen={isMessageBoxOpen}
        onClose={() => setIsMessageBoxOpen(false)}
        onSendMessage={handleSendMessage}
        recipientName="Alfred's Electronics Store"
        productTitle="iPhone 15 Pro Max - Brand New Sealed"
      />
    </>
  );
};

export default ProductActionButtons;




// import { FC, useState } from 'react';

// interface ProductActionButtonsProps {
//   onChatClick?: () => void;
//   onCallClick?: () => void;
//   onTradeAssuranceClick?: () => void;
//   phoneNumber?: string;
//   className?: string;
// }

// const ProductActionButtons: FC<ProductActionButtonsProps> = ({
//   onChatClick,
//   onCallClick,
//   onTradeAssuranceClick,
//   phoneNumber,
//   className = ""
// }) => {
//   const [showPhoneNumber, setShowPhoneNumber] = useState(false);

//   const handleChatClick = () => {
//     if (onChatClick) {
//       onChatClick();
//     } else {
//       console.log('Chat functionality not implemented');
//     }
//   };
  
//   const handleCallClick = () => {
//     if (onCallClick) {
//       onCallClick();
//     } else if (phoneNumber) {
//       setShowPhoneNumber(!showPhoneNumber);
//       // Default call behavior - open phone dialer
//       // window.location.href = `tel:${phoneNumber}`;
//     } else {
//       console.log('No phone number available');
//     }
//   };

//   const handleTradeAssuranceClick = () => {
//     if (onTradeAssuranceClick) {
//       onTradeAssuranceClick();
//     } else {
//       console.log('Trade Assurance functionality not implemented');
//     }
//   };

//   return (
//     <div className={`flex mt-6 space-x-2 sm:space-x-4 ${className}`}>
//       <button 
//         onClick={handleChatClick}
//         className="bg-orange-500 text-white px-3 sm:px-6 py-2 rounded hover:bg-orange-600 transition-colors flex-1 text-sm sm:text-base font-medium"
//       >
//         CHAT
//       </button>
      
//       <button 
//         onClick={handleCallClick}
//         className="border-2 border-orange-500 text-orange-500 px-3 sm:px-6 py-2 rounded hover:bg-orange-50 transition-all duration-300 flex-1 text-sm sm:text-base font-medium relative overflow-hidden min-h-[44px]"
//         disabled={!phoneNumber}
//       >
//         <div className="relative w-full h-full">
//           <div 
//             className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-in-out ${
//               showPhoneNumber ? 'transform -translate-x-full' : 'transform translate-x-0'
//             }`}
//           >
//             CALL NOW
//           </div>
          
//           <div 
//             className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-in-out ${
//               showPhoneNumber ? 'transform translate-x-0' : 'transform translate-x-full'
//             }`}
//           >
//             {phoneNumber || 'N/A'}
//           </div>
//         </div>
//       </button>
      
//       <button 
//         onClick={handleTradeAssuranceClick}
//         className="bg-blue-800 text-white px-1 sm:px-3 py-2 rounded hover:bg-blue-900 transition-colors flex-1 font-medium text-center min-h-[44px] flex items-center justify-center overflow-hidden"
//       >
//         <span
//           className="text-xs leading-tight sm:text-sm sm:leading-tight lg:text-base lg:leading-normal"
//           style={{
//             display: '-webkit-box',
//             WebkitLineClamp: 2,
//             WebkitBoxOrient: 'vertical'
//           }}
//         >
//           Bisame Trade Assurance
//         </span>
//       </button>
//     </div>
//   );
// };

// export default ProductActionButtons;
        


        // <div className="flex mt-6 space-x-2 sm:space-x-4">
        //     <button className="bg-orange-500 text-white px-3 sm:px-6 py-2 rounded hover:bg-orange-600 transition-colors flex-1 text-sm sm:text-base font-medium">
        //       CHAT
        //     </button>
        //     <button className="border-2 border-orange-500 text-orange-500 px-3 sm:px-6 py-2 rounded hover:bg-orange-50 transition-colors flex-1 text-sm sm:text-base font-medium">
        //       CALL NOW
        //     </button>
        //     <button className="bg-blue-800 text-white px-1 sm:px-3 py-2 rounded hover:bg-blue-900 transition-colors flex-1 font-medium text-center min-h-[44px] flex items-center justify-center overflow-hidden">
        //       <span
        //         className="text-xs leading-tight sm:text-sm sm:leading-tight lg:text-base lg:leading-normal"
        //         style={{
        //           display: '-webkit-box',
        //           WebkitLineClamp: 2,
        //           WebkitBoxOrient: 'vertical'
        //         }}
        //       >
        //         Bisame Trade Assurance
        //       </span>
        //     </button>
        //   </div>
        //   {/* <div className="flex mt-6 space-x-4">
        //     <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition-colors flex-1">
        //       CHAT
        //     </button>
        //     <button className="border-2 border-orange-500 text-orange-500 px-6 py-2 rounded hover:bg-orange-50 transition-colors flex-1">
        //       CALL NOW
        //     </button>
        //     <button className="bg-blue-800 text-white px-6 py-2 rounded hover:bg-blue-900 transition-colors flex-1">
        //       Bisame Trade Assurance
        //     </button>
        //   </div> */}