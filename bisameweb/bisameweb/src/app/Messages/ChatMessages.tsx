import React from 'react';
import ChatBubble from './ChatBubble';
import SafetyNotice from './SafetyNotice';
import { ChatMessage } from './types';

interface ChatMessagesProps {
  messages: ChatMessage[];
}

const ChatMessages: React.FC<ChatMessagesProps> = ({ messages }) => {
  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
      {/* Date separator */}
      <div className="flex justify-center">
        <time className="text-center text-gray-500 text-sm bg-white px-4 py-2 rounded-full shadow-sm">
          April 4, 2025
        </time>
      </div>

      {/* Safety notice */}
      <SafetyNotice 
        type="warning"
        message="Avoid paying in advance! Even for delivery"
      />

      {/* Chat messages */}
      <div className="space-y-3">
        {messages.map((message, index) => (
          <ChatBubble 
            key={message.id} 
            message={message}
            showAvatar={index === 0 || messages[index - 1].isOwn !== message.isOwn}
          />
        ))}
      </div>

      {/* Safety notice for WhatsApp */}
      <SafetyNotice 
        type="info"
        message="It's safer to stay in Bisame chat. We can't protect you in other messaging apps"
        icon="💚"
      />
    </div>
  );
};

export default ChatMessages;
