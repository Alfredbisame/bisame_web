import React from 'react';
import MessageItem from './MessageItem';
import { Message } from './types';

interface MessagesListProps {
  messages: Message[];
  selectedMessage: Message | null;
  onSelectMessage: (message: Message) => void;
}

const MessagesList: React.FC<MessagesListProps> = ({
  messages,
  selectedMessage,
  onSelectMessage
}) => {
  return (
    <section className="w-90 max-h-full bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">Conversations</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-gray-100">
          {messages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
              isSelected={selectedMessage?.id === message.id}
              onClick={() => onSelectMessage(message)}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MessagesList;
