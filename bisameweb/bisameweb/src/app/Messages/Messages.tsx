'use client';

import React, { useState, useEffect } from 'react';
import MessagesList from './MessagesList';
import ChatArea from './ChatArea';
import { Message, ChatMessage } from './types';

interface MessagesProps {
  initialContext?: {
    productTitle?: string;
    sellerId?: string;
    sellerName?: string;
  };
}

const mockMessages: Message[] = [
  {
    id: '1',
    avatar: 'Gy',
    avatarColor: 'bg-gray-400',
    title: '1bdrm Apartment in Achimota for rent',
    lastMessage: 'Still available',
    timestamp: new Date(),
    isRead: false,
    status: 'active'
  },
  {
    id: '2',
    avatar: undefined,
    avatarIcon: 'check',
    avatarColor: 'bg-blue-500',
    title: 'Francis Quarcoe',
    lastMessage: 'You: Is this still available?',
    timestamp: new Date('2023-06-08'),
    isRead: true,
    status: 'closed',
    adTitle: '1bdrm Apartment in Francis Quarcoe'
  },
  {
    id: '3',
    avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-blue-500',
    title: 'HUSH TECH COMPUTERS',
    lastMessage: 'Still available',
    timestamp: new Date('2023-04-04'),
    isRead: true,
    status: 'active',
    adTitle: 'Laptop Dell XPS 13 9310 16GB Intel Core I7 SSD 512GB'
  },
  {
    id: '4',
    avatar: 'GB',
    avatarColor: 'bg-gray-400',
    title: '1bdrm Apartment in Achimota for rent',
    lastMessage: 'Still available',
    timestamp: new Date(),
    isRead: false,
    status: 'active'
  },
  {
    id: '5',
    avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-blue-500',
    title: 'HUSH TECH COMPUTERS',
    lastMessage: 'Still available',
    timestamp: new Date('2023-04-04'),
    isRead: true,
    status: 'active',
    adTitle: 'Laptop Dell XPS 13 9310 16GB Intel Core I7 SSD 512GB'
  },
  {
    id: '6',
    avatar: undefined,
    avatarIcon: 'check',
    avatarColor: 'bg-blue-500',
    title: 'Kelvin Mensah',
    lastMessage: 'You: Is this still available?',
    timestamp: new Date('2024-06-08'),
    isRead: true,
    status: 'closed',
    adTitle: '1bdrm Apartment in Kelvin Mensah'
  },
  {
    id: '7',
    avatar: 'AM',
    avatarColor: 'bg-green-500',
    title: 'Akosua Motors',
    lastMessage: 'The car is in excellent condition',
    timestamp: new Date('2024-01-15'),
    isRead: false,
    status: 'active',
    adTitle: 'Toyota Camry 2018 - Low Mileage'
  },
  {
    id: '8',
    avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-purple-500',
    title: 'Samuel Osei',
    lastMessage: 'You: What\'s your best price?',
    timestamp: new Date('2024-01-12'),
    isRead: true,
    status: 'active',
    adTitle: 'iPhone 15 Pro Max - Brand New'
  },
  {
    id: '9',
    avatar: 'MF',
    avatarColor: 'bg-red-500',
    title: 'Modern Furniture Store',
    lastMessage: 'We can deliver tomorrow',
    timestamp: new Date('2024-01-10'),
    isRead: false,
    status: 'active',
    adTitle: 'Executive Office Chair - Leather'
  },
  {
    id: '10',
    avatar: undefined,
    avatarIcon: 'check',
    avatarColor: 'bg-yellow-500',
    title: 'Grace Asante',
    lastMessage: 'You: Can I come see it today?',
    timestamp: new Date('2024-01-08'),
    isRead: true,
    status: 'closed',
    adTitle: '2bdrm House in East Legon'
  },
  {
    id: '11',
    avatarImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-pink-500',
    title: 'Fashion Hub Ghana',
    lastMessage: 'Size 38 is available',
    timestamp: new Date('2024-01-05'),
    isRead: true,
    status: 'active',
    adTitle: 'Designer Sneakers - Limited Edition'
  },
  {
    id: '12',
    avatar: 'TG',
    avatarColor: 'bg-indigo-500',
    title: 'TechGuru Electronics',
    lastMessage: 'You: Does it come with warranty?',
    timestamp: new Date('2024-01-03'),
    isRead: true,
    status: 'active',
    adTitle: 'MacBook Pro M2 - 512GB SSD'
  },
  {
    id: '13',
    avatar: 'KA',
    avatarColor: 'bg-orange-500',
    title: 'Kwame Auto Parts',
    lastMessage: 'Original parts only',
    timestamp: new Date('2023-12-28'),
    isRead: false,
    status: 'active',
    adTitle: 'Toyota Corolla Brake Pads'
  },
  {
    id: '14',
    avatarImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-teal-500',
    title: 'Ama\'s Kitchen Appliances',
    lastMessage: 'You: Is installation included?',
    timestamp: new Date('2023-12-25'),
    isRead: true,
    status: 'active',
    adTitle: 'Samsung Refrigerator - Double Door'
  },
  {
    id: '15',
    avatar: 'RH',
    avatarColor: 'bg-cyan-500',
    title: 'Royal Homes Realty',
    lastMessage: 'Viewing scheduled for 2PM',
    timestamp: new Date('2023-12-20'),
    isRead: false,
    status: 'active',
    adTitle: '3bdrm Apartment in Airport Residential'
  },
  {
    id: '16',
    avatar: undefined,
    avatarIcon: 'check',
    avatarColor: 'bg-lime-500',
    title: 'Joseph Nkrumah',
    lastMessage: 'You: Final price?',
    timestamp: new Date('2023-12-18'),
    isRead: true,
    status: 'closed',
    adTitle: 'Honda Civic 2020 - Automatic'
  },
  {
    id: '17',
    avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-emerald-500',
    title: 'Sports World Ghana',
    lastMessage: 'All sizes in stock',
    timestamp: new Date('2023-12-15'),
    isRead: true,
    status: 'active',
    adTitle: 'Nike Air Jordan Retro 11'
  },
  {
    id: '18',
    avatar: 'BM',
    avatarColor: 'bg-violet-500',
    title: 'Beauty & More',
    lastMessage: 'You: Do you have other colors?',
    timestamp: new Date('2023-12-12'),
    isRead: true,
    status: 'active',
    adTitle: 'Professional Hair Dryer Set'
  },
  {
    id: '19',
    avatar: 'GC',
    avatarColor: 'bg-rose-500',
    title: 'Golden Choice Properties',
    lastMessage: 'Rent is negotiable',
    timestamp: new Date('2023-12-10'),
    isRead: false,
    status: 'active',
    adTitle: 'Shop Space in Osu - Prime Location'
  },
  {
    id: '20',
    avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    avatarColor: 'bg-amber-500',
    title: 'Michael\'s Music Store',
    lastMessage: 'You: Can I test it first?',
    timestamp: new Date('2023-12-08'),
    isRead: true,
    status: 'active',
    adTitle: 'Yamaha Electric Guitar - Mint Condition'
  }
];

const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    content: 'Still available',
    timestamp: new Date(),
    isOwn: false,
    type: 'text'
  },
  {
    id: '2',
    content: 'Yeah',
    timestamp: new Date(),
    isOwn: false,
    type: 'text'
  },
  {
    id: '3',
    content: 'Is this still available?',
    timestamp: new Date(),
    isOwn: true,
    type: 'text',
    status: 'read'
  },
  {
    id: '4',
    content: 'What is your location?',
    timestamp: new Date(),
    isOwn: true,
    type: 'text',
    status: 'read'
  }
];

const Messages: React.FC<MessagesProps> = ({ }) => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(mockMessages[0]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [isTyping, setIsTyping] = useState(false);

  // Reset state when selectedMessage changes
  useEffect(() => {
    if (!selectedMessage && messages.length > 0) {
      setSelectedMessage(messages[0]);
    }
  }, [selectedMessage, messages]);

  const handleSendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      timestamp: new Date(),
      isOwn: true,
      type: 'text',
      status: 'read'
    };
    setChatMessages(prev => [...prev, newMessage]);
    if (selectedMessage) {
      const updatedMessages = messages.map(msg =>
        msg.id === selectedMessage.id
          ? { ...msg, lastMessage: `You: ${content}`, timestamp: new Date(), isRead: true }
          : msg
      );
      setMessages(updatedMessages);
    }

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const responses = [
        'Thanks for your message! I\'ll get back to you soon.',
        'Hello! Yes, this item is still available.',
        'Hi there! Let me check on that for you.',
        'Thanks for your interest in this product!',
        'I\'ll be happy to help you with that.'
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      const response: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: randomResponse,
        timestamp: new Date(),
        isOwn: false,
        type: 'text'
      };
      setChatMessages(prev => [...prev, response]);
      if (selectedMessage) {
        const updatedMessages = messages.map(msg =>
          msg.id === selectedMessage.id
            ? { ...msg, lastMessage: response.content, timestamp: new Date(), isRead: false }
            : msg
        );
        setMessages(updatedMessages);
      }
    }, 1500 + Math.random() * 1000);
  };

  const handleSelectMessage = (message: Message) => {
    setSelectedMessage(message);
    if (!message.isRead) {
      const updatedMessages = messages.map(msg =>
        msg.id === message.id ? { ...msg, isRead: true } : msg
      );
      setMessages(updatedMessages);
    }
    if (message.id === '1') {
      setChatMessages(mockChatMessages);
    } else if (message.id === '2') {
      setChatMessages([
        {
          id: '1',
          content: 'Is this still available?',
          timestamp: new Date('2023-06-08T10:00:00'),
          isOwn: true,
          type: 'text',
          status: 'read'
        },
        {
          id: '2',
          content: 'Yes, it is! Would you like to schedule a viewing?',
          timestamp: new Date('2023-06-08T10:05:00'),
          isOwn: false,
          type: 'text'
        }
      ]);
    } else if (message.id === '3') {
      setChatMessages([
        {
          id: '1',
          content: 'Thanks for your interest in our products!',
          timestamp: new Date(),
          isOwn: false,
          type: 'text'
        }
      ]);
    } else {
      setChatMessages([]);
    }
  };

  return (
    <div className="p-6 mt-6 mb-10">
    <div className="w-full max-w-7xl mx-auto bg-orange-50 rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 h-16 shadow-sm">
        <div className="flex items-center space-x-4">
          <span className="text-blue-600 font-bold text-lg select-none">My Messages</span>
        </div>
        <div className="text-blue-600 font-semibold text-sm select-none hidden sm:block">
          ALFRED FIANYO
        </div>
        <div className="flex items-center space-x-3">
          <button
            aria-label="Flag"
            className="border border-gray-300 rounded-lg p-2 text-orange-600 hover:bg-orange-50 focus:outline-none transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 2h6.5a2 2 0 012 2v6a2 2 0 01-2 2H9l-1-2H5a2 2 0 01-2-2z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex h-[70vh] overflow-hidden">
        {/* Messages List - Left Panel */}
        <div className="w-1/3 border-r border-gray-200 bg-gray-50">
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="relative">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <MessagesList
            messages={messages}
            selectedMessage={selectedMessage}
            onSelectMessage={handleSelectMessage}
          />
        </div>

        {/* Chat Area - Right Panel */}
        <div className="flex-1 flex flex-col bg-white">
          {selectedMessage ? (
            <ChatArea
              selectedMessage={selectedMessage}
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              isTyping={isTyping}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-gray-500">Choose a message from the list to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
    </div>
  );
};

export default Messages;



// 'use client';

// import React, { useState, useEffect } from 'react';
// import MessagesList from './MessagesList';
// import ChatArea from './ChatArea';
// import { Message, ChatMessage } from './types';

// interface MessagesProps {
//   isOpen: boolean;
//   onClose: () => void;
//   initialContext?: {
//     productTitle?: string;
//     sellerId?: string;
//     sellerName?: string;
//   };
// }
// const mockMessages: Message[] = [
//   {
//     id: '1',
//     avatar: 'Gy',
//     avatarColor: 'bg-gray-400',
//     title: '1bdrm Apartment in Achimota for rent',
//     lastMessage: 'Still available',
//     timestamp: new Date(),
//     isRead: false,
//     status: 'active'
//   },
//   {
//     id: '2',
//     avatar: undefined,
//     avatarIcon: 'check',
//     avatarColor: 'bg-blue-500',
//     title: 'Francis Quarcoe',
//     lastMessage: 'You: Is this still available?',
//     timestamp: new Date('2023-06-08'),
//     isRead: true,
//     status: 'closed',
//     adTitle: '1bdrm Apartment in Francis Quarcoe'
//   },
//   {
//     id: '3',
//     avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-blue-500',
//     title: 'HUSH TECH COMPUTERS',
//     lastMessage: 'Still available',
//     timestamp: new Date('2023-04-04'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Laptop Dell XPS 13 9310 16GB Intel Core I7 SSD 512GB'
//   },
//   {
//     id: '4',
//     avatar: 'GB',
//     avatarColor: 'bg-gray-400',
//     title: '1bdrm Apartment in Achimota for rent',
//     lastMessage: 'Still available',
//     timestamp: new Date(),
//     isRead: false,
//     status: 'active'
//   },
//   {
//     id: '5',
//     avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-blue-500',
//     title: 'HUSH TECH COMPUTERS',
//     lastMessage: 'Still available',
//     timestamp: new Date('2023-04-04'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Laptop Dell XPS 13 9310 16GB Intel Core I7 SSD 512GB'
//   },
//   {
//     id: '6',
//     avatar: undefined,
//     avatarIcon: 'check',
//     avatarColor: 'bg-blue-500',
//     title: 'Kelvin Mensah',
//     lastMessage: 'You: Is this still available?',
//     timestamp: new Date('2024-06-08'),
//     isRead: true,
//     status: 'closed',
//     adTitle: '1bdrm Apartment in Kelvin Mensah'
//   },
//   {
//     id: '7',
//     avatar: 'AM',
//     avatarColor: 'bg-green-500',
//     title: 'Akosua Motors',
//     lastMessage: 'The car is in excellent condition',
//     timestamp: new Date('2024-01-15'),
//     isRead: false,
//     status: 'active',
//     adTitle: 'Toyota Camry 2018 - Low Mileage'
//   },
//   {
//     id: '8',
//     avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-purple-500',
//     title: 'Samuel Osei',
//     lastMessage: 'You: What\'s your best price?',
//     timestamp: new Date('2024-01-12'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'iPhone 15 Pro Max - Brand New'
//   },
//   {
//     id: '9',
//     avatar: 'MF',
//     avatarColor: 'bg-red-500',
//     title: 'Modern Furniture Store',
//     lastMessage: 'We can deliver tomorrow',
//     timestamp: new Date('2024-01-10'),
//     isRead: false,
//     status: 'active',
//     adTitle: 'Executive Office Chair - Leather'
//   },
//   {
//     id: '10',
//     avatar: undefined,
//     avatarIcon: 'check',
//     avatarColor: 'bg-yellow-500',
//     title: 'Grace Asante',
//     lastMessage: 'You: Can I come see it today?',
//     timestamp: new Date('2024-01-08'),
//     isRead: true,
//     status: 'closed',
//     adTitle: '2bdrm House in East Legon'
//   },
//   {
//     id: '11',
//     avatarImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-pink-500',
//     title: 'Fashion Hub Ghana',
//     lastMessage: 'Size 38 is available',
//     timestamp: new Date('2024-01-05'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Designer Sneakers - Limited Edition'
//   },
//   {
//     id: '12',
//     avatar: 'TG',
//     avatarColor: 'bg-indigo-500',
//     title: 'TechGuru Electronics',
//     lastMessage: 'You: Does it come with warranty?',
//     timestamp: new Date('2024-01-03'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'MacBook Pro M2 - 512GB SSD'
//   },
//   {
//     id: '13',
//     avatar: 'KA',
//     avatarColor: 'bg-orange-500',
//     title: 'Kwame Auto Parts',
//     lastMessage: 'Original parts only',
//     timestamp: new Date('2023-12-28'),
//     isRead: false,
//     status: 'active',
//     adTitle: 'Toyota Corolla Brake Pads'
//   },
//   {
//     id: '14',
//     avatarImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-teal-500',
//     title: 'Ama\'s Kitchen Appliances',
//     lastMessage: 'You: Is installation included?',
//     timestamp: new Date('2023-12-25'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Samsung Refrigerator - Double Door'
//   },
//   {
//     id: '15',
//     avatar: 'RH',
//     avatarColor: 'bg-cyan-500',
//     title: 'Royal Homes Realty',
//     lastMessage: 'Viewing scheduled for 2PM',
//     timestamp: new Date('2023-12-20'),
//     isRead: false,
//     status: 'active',
//     adTitle: '3bdrm Apartment in Airport Residential'
//   },
//   {
//     id: '16',
//     avatar: undefined,
//     avatarIcon: 'check',
//     avatarColor: 'bg-lime-500',
//     title: 'Joseph Nkrumah',
//     lastMessage: 'You: Final price?',
//     timestamp: new Date('2023-12-18'),
//     isRead: true,
//     status: 'closed',
//     adTitle: 'Honda Civic 2020 - Automatic'
//   },
//   {
//     id: '17',
//     avatarImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-emerald-500',
//     title: 'Sports World Ghana',
//     lastMessage: 'All sizes in stock',
//     timestamp: new Date('2023-12-15'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Nike Air Jordan Retro 11'
//   },
//   {
//     id: '18',
//     avatar: 'BM',
//     avatarColor: 'bg-violet-500',
//     title: 'Beauty & More',
//     lastMessage: 'You: Do you have other colors?',
//     timestamp: new Date('2023-12-12'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Professional Hair Dryer Set'
//   },
//   {
//     id: '19',
//     avatar: 'GC',
//     avatarColor: 'bg-rose-500',
//     title: 'Golden Choice Properties',
//     lastMessage: 'Rent is negotiable',
//     timestamp: new Date('2023-12-10'),
//     isRead: false,
//     status: 'active',
//     adTitle: 'Shop Space in Osu - Prime Location'
//   },
//   {
//     id: '20',
//     avatarImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
//     avatarColor: 'bg-amber-500',
//     title: 'Michael\'s Music Store',
//     lastMessage: 'You: Can I test it first?',
//     timestamp: new Date('2023-12-08'),
//     isRead: true,
//     status: 'active',
//     adTitle: 'Yamaha Electric Guitar - Mint Condition'
//   }
// ];

// const mockChatMessages: ChatMessage[] = [
//   {
//     id: '1',
//     content: 'Still available',
//     timestamp: new Date(),
//     isOwn: false,
//     type: 'text'
//   },
//   {
//     id: '2',
//     content: 'Yeah',
//     timestamp: new Date(),
//     isOwn: false,
//     type: 'text'
//   },
//   {
//     id: '3',
//     content: 'Is this still available?',
//     timestamp: new Date(),
//     isOwn: true,
//     type: 'text',
//     status: 'read'
//   },
//   {
//     id: '4',
//     content: 'What is your location?',
//     timestamp: new Date(),
//     isOwn: true,
//     type: 'text',
//     status: 'read'
//   }
// ];

// const Messages: React.FC<MessagesProps> = ({ isOpen, onClose }) => {
//   const [selectedMessage, setSelectedMessage] = useState<Message | null>(mockMessages[0]);
//   const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
//   const [messages, setMessages] = useState<Message[]>(mockMessages);
//   const [isTyping, setIsTyping] = useState(false);
  
//   // Reset state when modal closes
//   useEffect(() => {
//     if (!isOpen) {
//       setSelectedMessage(null);
//       setChatMessages([]);
//     }
//   }, [isOpen]);

//   // Handle escape key to close modal
//   useEffect(() => {
//     const handleEscape = (e: KeyboardEvent) => {
//       if (e.key === 'Escape' && isOpen) {
//         onClose();
//       }
//     };

//     if (isOpen) {
//       document.addEventListener('keydown', handleEscape);
//       // Prevent body scroll when modal is open
//       document.body.style.overflow = 'hidden';
//     }
    
//     return () => {
//       document.removeEventListener('keydown', handleEscape);
//       document.body.style.overflow = 'unset';
//     };
//   }, [isOpen, onClose]);
  
//   const handleSendMessage = (content: string) => {
//     const newMessage: ChatMessage = {
//       id: Date.now().toString(),
//       content,
//       timestamp: new Date(),
//       isOwn: true,
//       type: 'text',
//       status: 'sent'
//     };

//     setChatMessages(prev => [...prev, newMessage]);

//     // Update the last message in the messages list
//     if (selectedMessage) {
//       const updatedMessages = messages.map(msg => 
//         msg.id === selectedMessage.id 
//           ? { ...msg, lastMessage: `You: ${content}`, timestamp: new Date(), isRead: true }
//           : msg
//       );
//       setMessages(updatedMessages);
//     }
    
//     // Simulate typing indicator and response
//     setIsTyping(true);
//     setTimeout(() => {
//       setIsTyping(false);
      
//       // Random responses
//       const responses = [
//         'Thanks for your message! I\'ll get back to you soon.',
//         'Hello! Yes, this item is still available.',
//         'Hi there! Let me check on that for you.',
//         'Thanks for your interest in this product!',
//         'I\'ll be happy to help you with that.'
//       ];
//       const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
//       // Simulate response
//       const response: ChatMessage = {
//         id: (Date.now() + 1).toString(),
//         content: randomResponse,
//         timestamp: new Date(),
//         isOwn: false,
//         type: 'text'
//       };
      
//       setChatMessages(prev => [...prev, response]);
      
//       // Update the last message with the response
//       if (selectedMessage) {
//         const updatedMessages = messages.map(msg => 
//           msg.id === selectedMessage.id 
//             ? { ...msg, lastMessage: response.content, timestamp: new Date(), isRead: false }
//             : msg
//         );
//         setMessages(updatedMessages);
//       }
//     }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
//   };
  
//   const handleSelectMessage = (message: Message) => {
//     setSelectedMessage(message);
    
//     // Mark as unread if needed
//     if (!message.isRead) {
//       const updatedMessages = messages.map(msg => 
//         msg.id === message.id ? { ...msg, isRead: true } : msg
//       );
//       setMessages(updatedMessages);
//     }

//     // Load chat messages based on selected message
//     if (message.id === '1') {
//       setChatMessages(mockChatMessages);
//     } else if (message.id === '2') {
//       setChatMessages([
//         {
//           id: '1',
//           content: 'Is this still available?',
//           timestamp: new Date('2023-06-08T10:00:00'),
//           isOwn: true,
//           type: 'text',
//           status: 'read'
//         },
//         {
//           id: '2',
//           content: 'Yes, it is! Would you like to schedule a viewing?',
//           timestamp: new Date('2023-06-08T10:05:00'),
//           isOwn: false,
//           type: 'text'
//         }
//       ]);
//     } else if (message.id === '3') {
//       setChatMessages([
//         {
//           id: '1',
//           content: 'Thanks for your interest in our products!',
//           timestamp: new Date(),
//           isOwn: false,
//           type: 'text'
//         }
//       ]);
//     } else {
//       setChatMessages([]);
//     }
//   };
  
//   const handleBackdropClick = (e: React.MouseEvent) => {
//     if (e.target === e.currentTarget) {
//       onClose();
//     }
//   };
  
//   if (!isOpen) return null;
  
//   return (
//     <div 
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       onClick={handleBackdropClick}
//     >
//       {/* Backdrop with blur */}
//       <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      
//       {/* Modal Container */}
//       <div className="relative w-full max-w-6xl h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-300 transform scale-95 opacity-0 animate-bounceIn">
//         {/* Header */}
//         <header className="flex items-center justify-between bg-white border-b border-gray-200 px-6 h-16 shadow-sm">
//           <div className="flex items-center space-x-4">
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               aria-label="Close messages"
//             >
//               <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//             <span className="text-blue-600 font-bold text-lg select-none">
//               My Messages
//             </span>
//           </div>
          
//           <div className="text-blue-600 font-semibold text-sm select-none hidden sm:block">
//             ALFRED FIANYO
//           </div>
          
//           <div className="flex items-center space-x-3">
//             <button
//               aria-label="Flag"
//               className="border border-gray-300 rounded-lg p-2 text-orange-600 hover:bg-orange-50 focus:outline-none transition-colors"
//             >
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 2h6.5a2 2 0 012 2v6a2 2 0 01-2 2H9l-1-2H5a2 2 0 01-2-2z" />
//               </svg>
//             </button>
//           </div>
//         </header>

//         {/* Main Content */}
//         <main className="flex flex-1 h-[calc(90vh-4rem)] overflow-hidden">
//           {/* Messages List - Left Panel */}
//           <div className="w-1/3 border-r border-gray-200 bg-gray-50">
//             <div className="p-4 border-b border-gray-200 bg-white">
//               <div className="relative">
//                 <input
//                   type="text"
//                   placeholder="Search conversations..."
//                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//               </div>
//             </div>
//             <MessagesList
//               messages={messages}
//               selectedMessage={selectedMessage}
//               onSelectMessage={handleSelectMessage}
//             />
//           </div>
          
//           {/* Chat Area - Right Panel */}
//           <div className="flex-1 flex flex-col bg-white">
//             {selectedMessage ? (
//               <ChatArea
//             selectedMessage={selectedMessage}
//             messages={chatMessages}
//             onSendMessage={handleSendMessage}
//             isTyping={isTyping}
//             />
//             ) : (
//               <div className="flex-1 flex items-center justify-center bg-gray-50">
//                 <div className="text-center">
//                   <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//                     </svg>
//                   </div>
//                   <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
//                   <p className="text-gray-500">Choose a message from the list to start chatting</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Messages;