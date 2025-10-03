"use client";

import { useState, useEffect } from 'react';
import { Product } from '../ProductDetail';
import { getImageUrl } from '../utils/imageUtils';

export const useImageGallery = (product: Product) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [thumbnailStartIndex, _setThumbnailStartIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Prevent scrolling when image is fullscreen
  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isFullscreen]);

  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    } else if (product?.image?.length) {
      setCurrentImageIndex(product.image.length - 1);
    }
  };

  const handleNextImage = () => {
    if (product?.image?.length && currentImageIndex < product.image.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else {
      setCurrentImageIndex(0);
    }
  };

  const handleImageSelect = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleOpenFullscreen = () => {
    setIsFullscreen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreen(false);
  };

  // Get current main image with dimensions
  const mainImageUrl = product.image[currentImageIndex]?.image_link 
    ? getImageUrl(product.image[currentImageIndex].image_link, 800, 800) 
    : '/f4.png';
  
  // Get visible thumbnails (up to 6)
  const visibleThumbnails = product.image.length > 0
    ? product.image.slice(thumbnailStartIndex, thumbnailStartIndex + 6)
    : [{ image_link: mainImageUrl }];

  return {
    currentImageIndex,
    thumbnailStartIndex,
    isFullscreen,
    mainImageUrl,
    visibleThumbnails,
    handlePrevImage,
    handleNextImage,
    handleImageSelect,
    handleOpenFullscreen,
    handleCloseFullscreen
  };
};
