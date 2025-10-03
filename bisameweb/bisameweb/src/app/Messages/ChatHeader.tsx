import React from 'react';
import Image from 'next/image';
import { Message } from './types';

interface ChatHeaderProps {
  selectedMessage: Message;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({ selectedMessage }) => {
  return (
    <div className="flex items-center justify-between bg-white px-6 py-4 border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
      <Image 
        alt="Product image" 
        width={64}  // w-16 = 64px
        height={48} // h-12 = 48px
        className="object-cover rounded-lg border border-gray-200"
        src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=150&fit=crop"
        unoptimized // Required for external URLs unless configured in next.config.js
      />
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">
          {selectedMessage.adTitle || selectedMessage.title}
        </p>
        <p className="text-orange-600 font-bold text-lg">
          GH₵ 8,000
        </p>
      </div>
    </div>
      <button className="bg-blue-600 text-white text-sm font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span>Show contact</span>
      </button>
    </div>
  );
};

export default ChatHeader;
