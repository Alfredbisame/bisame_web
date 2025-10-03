"use client";

import { FC } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface FullscreenModalProps {
  isOpen: boolean;
  imageUrl: string;
  imageAlt: string;
  onClose: () => void;
  onPrevImage: () => void;
  onNextImage: () => void;
}

const FullscreenModal: FC<FullscreenModalProps> = ({
  isOpen,
  imageUrl,
  imageAlt,
  onClose,
  onPrevImage,
  onNextImage
}) => {
  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/80 rounded-full p-2 z-50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      
      {/* Fullscreen image container with nav arrows */}
      <motion.div
        className="relative flex items-center justify-center w-full h-full"
        onClick={(e) => e.stopPropagation()} // prevent backdrop click from closing
      >
        {/* Prev arrow */}
        <button
          onClick={onPrevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors z-50"
          aria-label="Previous image"
        >
          <FaArrowLeft size={24} />
        </button>
        
        {/* The zoomed image itself */}
        <motion.img
          src={imageUrl}
          alt={imageAlt}
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="max-w-full max-h-full object-contain cursor-zoom-out rounded"
        />

        {/* Next arrow */}
        <button
          onClick={onNextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/80 transition-colors z-50"
          aria-label="Next image"
        >
          <FaArrowRight size={24} />
        </button>
      </motion.div>
    </motion.div>
  );
};

export default FullscreenModal;
