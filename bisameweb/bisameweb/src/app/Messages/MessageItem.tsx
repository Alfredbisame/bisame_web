import React from 'react';
import Image from 'next/image';
import { Message } from './types';

interface MessageItemProps {
  message: Message;
  isSelected: boolean;
  onClick: () => void;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, isSelected, onClick }) => {
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) {
      return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (days < 7) {
      return timestamp.toLocaleDateString([], { weekday: 'short' });
    } else {
      return timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <li 
      className={`flex items-start p-4 space-x-3 cursor-pointer transition-colors hover:bg-gray-50 ${
        isSelected ? 'bg-blue-50 border-r-2 border-blue-500' : ''
      }`}
      onClick={onClick}
    >
      {/* Avatar */}
    <div className={`flex items-center justify-center w-12 h-12 rounded-full ${message.avatarColor} text-white font-semibold flex-shrink-0`}>
      {message.avatarImage ? (
        <Image
          src={message.avatarImage}
          alt={message.title}
          width={48}
          height={48}
          className="rounded-full object-cover"
          unoptimized // Required for external URLs unless configured in next.config.js
        />
      ) : message.avatarIcon === 'check' ? (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        message.avatar
      )}
    </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {message.title}
          </p>
          <time className="text-xs text-gray-500 flex-shrink-0 ml-2">
            {formatTimestamp(message.timestamp)}
          </time>
        </div>
        
        {message.status === 'closed' && message.adTitle && (
          <div className="flex items-center space-x-2 mt-1">
            <span className="bg-orange-500 text-white text-xs whitespace-nowrap font-medium rounded px-2 py-0.5">
              Closed ad
            </span>
            <p className="text-xs text-gray-600 truncate">
              {message.adTitle}
            </p>
          </div>
        )}
        
        <p className="text-sm text-gray-600 truncate mt-1">
          {message.lastMessage}
        </p>
        
        {!message.isRead && (
          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
        )}
      </div>
    </li>
  );
};

export default MessageItem;
