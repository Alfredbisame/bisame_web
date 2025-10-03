"use client";
import React from 'react';
import { Briefcase, ShoppingBag } from 'lucide-react';
import { FaTimes } from 'react-icons/fa';

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectServices: () => void;
  onSelectBuySell: () => void;
}

const PostAdModal: React.FC<PostAdModalProps> = ({
  isOpen,
  onClose,
  onSelectServices,
  onSelectBuySell
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-xl w-[320px] sm:w-[400px] p-6 shadow-2xl transform transition-all duration-300 scale-95 opacity-0 animate-bounceIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 group"
          aria-label="Close modal"
        >
            <FaTimes />
          {/* <X className="w-5 h-5 text-gray-500 group-hover:text-gray-700" /> */}
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">
            POST AD
          </h2>
          <p className="text-base text-gray-600 text-center">
            SELECT WHERE TO POST
          </p>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {/* Services Option */}
          <button
            onClick={onSelectServices}
            className="w-full flex items-center gap-4 border border-gray-200 rounded-lg p-4 text-left hover:border-orange-300 hover:shadow-md hover:bg-orange-50 transition-all duration-200 group"
          >
            <div className="flex-shrink-0 relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                Services
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Post your business or service you render
              </p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            </div>
          </button>

          {/* Buy & Sell Option */}
          <button
            onClick={onSelectBuySell}
            className="w-full flex items-center gap-4 border border-gray-200 rounded-lg p-4 text-left hover:border-orange-300 hover:shadow-md hover:bg-orange-50 transition-all duration-200 group"
          >
            <div className="flex-shrink-0 relative">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                Buy & Sell
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Post items or products to sell. eg. Electronics, Fashion, Vehicles
              </p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-500 text-center">
            Choose the category that best fits your listing
          </p>
        </div>
      </div>
    </div>
  );
};

export default PostAdModal;
