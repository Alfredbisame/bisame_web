'use client';

import React, { useState, useEffect } from 'react';
import QuickMessagesList from './QuickMessagesList';
import MessageInput from './MessageInput';

interface MessageBoxModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage?: (message: string) => void;
  recipientName?: string;
  productTitle?: string;
}

const MessageBoxModal: React.FC<MessageBoxModalProps> = ({
  isOpen,
  onClose,
  onSendMessage,
  recipientName = "Seller",
  productTitle
}) => {
  const [message, setMessage] = useState('');
  const [selectedQuickMessage, setSelectedQuickMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setMessage('');
      setSelectedQuickMessage('');
      setIsLoading(false);
      setShowSuccessAnimation(false);
    }
  }, [isOpen]);

  const handleQuickMessageSelect = (quickMessage: string) => {
    if (selectedQuickMessage === quickMessage) {
      // Deselect if clicking the same message
      setSelectedQuickMessage('');
      setMessage('');
    } else {
      // Select new message
      setSelectedQuickMessage(quickMessage);
      setMessage(quickMessage);
    }
  };

  const handleMessageChange = (newMessage: string) => {
    setMessage(newMessage);
    // Clear selected quick message if user types something different
    if (newMessage !== selectedQuickMessage) {
      setSelectedQuickMessage('');
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    setIsLoading(true);
    
    try {
      if (onSendMessage) {
        await onSendMessage(message.trim());
      }
      
      // Show success animation
      setShowSuccessAnimation(true);
      
      // Wait for animation then close
      setTimeout(() => {
        setMessage('');
        setSelectedQuickMessage('');
        setShowSuccessAnimation(false);
        onClose();
      }, 1500);
      
    } catch (error) {
      console.error('Failed to send message:', error);
      // You could add error state handling here
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      {/* Enhanced Backdrop with blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/40 to-black/50 backdrop-blur-md" />
      
      {/* Modal Container with enhanced animations */}
      <div className={`
        relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden
        transform transition-all duration-500 ease-out
        ${isOpen ? 'scale-100 opacity-100 translate-y-0 duration-300 transform animate-bounceIn' : 'scale-95 opacity-0 translate-y-4'}
        ${showSuccessAnimation ? 'animate-pulse' : ''}
      `}>
        
        {/* Success Overlay */}
        {showSuccessAnimation && (
          <div className="absolute inset-0 bg-blue-500/10 backdrop-blur-sm z-10 flex items-center justify-center">
            <div className="bg-white rounded-full p-4 shadow-lg animate-bounce">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        )}

        {/* Enhanced Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-blue-50 via-orange-50 to-orange-50 border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <h3 className="text-gray-900 font-bold text-xl">Send Message</h3>
              </div>
              
              {productTitle && (
                <div className="bg-white/70 rounded-lg p-2 mb-2 border border-blue-100">
                  <p className="text-gray-700 text-sm font-medium truncate">
                    📦 {productTitle}
                  </p>
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">
                    {recipientName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <p className="text-blue-600 text-sm font-semibold">
                  To: {recipientName}
                </p>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              disabled={isLoading}
              className="p-2 hover:bg-white/80 rounded-xl transition-all duration-200 group disabled:opacity-50"
              aria-label="Close message box"
            >
              <svg 
                className="w-6 h-6 text-gray-400 group-hover:text-gray-600 group-hover:rotate-90 transition-all duration-200" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Quick Messages Section */}
        <div className="bg-gray-50/50">
          <QuickMessagesList 
            onMessageSelect={handleQuickMessageSelect}
            selectedMessage={selectedQuickMessage}
          />
        </div>

        {/* Message Input Section */}
        <div className="bg-white">
          <MessageInput
            value={message}
            onChange={handleMessageChange}
            placeholder="Type your message here..."
          />
        </div>

        {/* Enhanced Action Buttons */}
        <div className="px-6 pb-6 bg-gray-50/30">
          <div className="flex space-x-4">
            <button
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-6 py-3 border-2 border-orange-300 text-orange-600 rounded-xl hover:bg-orange-50 hover:border-orange-400 transition-all duration-200 font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Cancel
            </button>
            
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
              className={`
                flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform
                ${message.trim() && !isLoading
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl scale-100 hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed scale-100'
                }
              `}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Sending...</span>
                </div>
              ) : showSuccessAnimation ? (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Sent!</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  <span>Start Chat</span>
                </div>
              )}
            </button>
          </div>
          
          {/* Message Counter */}
          <div className="flex justify-between items-center mt-3 text-xs text-gray-500">
            <span>
              {message.trim() ? `${message.length} characters` : 'No message typed'}
            </span>
            <span className="flex items-center space-x-1">
              <div className="w-1 h-1 bg-green-400 rounded-full animate-pulse"></div>
              <span>Ready to send</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBoxModal;
