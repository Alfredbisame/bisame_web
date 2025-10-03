"use client";

import Image from 'next/image';
import { FC } from 'react';
import { motion } from 'framer-motion';

interface MainImageDisplayProps {
  imageUrl: string;
  imageAlt: string;
  onImageClick: () => void;
}

const MainImageDisplay: FC<MainImageDisplayProps> = ({
  imageUrl,
  imageAlt,
  onImageClick
}) => {
  return (
    <motion.div
      className="relative w-full max-w-lg border rounded-md overflow-hidden cursor-zoom-in"
      onClick={onImageClick}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="aspect-w-12 aspect-h-4 relative" style={{ height: '400px' }}>
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover rounded-sm"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/f4.png';
          }}
        />
      </div>
    </motion.div>
  );
};

export default MainImageDisplay;
