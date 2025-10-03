import React from 'react';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';
import { Message, ChatMessage } from './types';

interface ChatAreaProps {
  selectedMessage: Message | null;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  isTyping: boolean;
}

const ChatArea: React.FC<ChatAreaProps> = ({
  selectedMessage,
  messages,
  onSendMessage
}) => {
  if (!selectedMessage) {
    return (
      <section className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
          <p className="text-gray-500">Choose a conversation from the sidebar to start messaging</p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex-1 flex flex-col bg-gray-50 min-h-full overflow-y-auto">
      <ChatHeader selectedMessage={selectedMessage} />
      <ChatMessages messages={messages} />
      <ChatInput onSendMessage={onSendMessage} />
    </section>
  );
};

export default ChatArea;
