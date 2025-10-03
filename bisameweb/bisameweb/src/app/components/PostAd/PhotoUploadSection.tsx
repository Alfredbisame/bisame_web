'use client';

import { useState, useRef, useCallback } from 'react';
import { Camera, Info, X, Upload, GripVertical } from 'lucide-react';
import Image from 'next/image';

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  isMain?: boolean;
}

interface PhotoUploadSectionProps {
  onImagesChange?: (hasImages: boolean, images?: UploadedImage[]) => void;
  maxImages?: number;
  maxFileSize?: number; // in MB
}

const PhotoUploadSection = ({ 
  onImagesChange, 
  maxImages = 10,
  maxFileSize = 5 
}: PhotoUploadSectionProps) => {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notify parent component about images change
  const notifyImagesChange = useCallback((updatedImages: UploadedImage[]) => {
    onImagesChange?.(updatedImages.length > 0, updatedImages);
  }, [onImagesChange]);

  // Handle file selection
  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(files).forEach(file => {
      // Check file type
      if (!file.type.match(/^image\/(jpeg|jpg|png)$/)) {
        errors.push(`${file.name}: Only JPG and PNG files are allowed`);
        return;
      }

      // Check file size
      if (file.size > maxFileSize * 1024 * 1024) {
        errors.push(`${file.name}: File size must be less than ${maxFileSize}MB`);
        return;
      }

      validFiles.push(file);
    });

    // Show errors if any
    if (errors.length > 0) {
      alert(errors.join('\n'));
    }

    // Check total images limit
    const remainingSlots = maxImages - images.length;
    const filesToAdd = validFiles.slice(0, remainingSlots);

    if (validFiles.length > remainingSlots) {
      alert(`You can only upload ${remainingSlots} more image(s). Maximum ${maxImages} images allowed.`);
    }

    // Create image objects
    const newImages: UploadedImage[] = filesToAdd.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      preview: URL.createObjectURL(file),
      isMain: images.length === 0 // First image is main
    }));

    const updatedImages = [...images, ...newImages];
    setImages(updatedImages);
    notifyImagesChange(updatedImages);
  };

  // Handle drag and drop for file upload
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  // Remove image
  const removeImage = (id: string) => {
    const updatedImages = images.filter(img => img.id !== id);
    
    // If removed image was main, make first image main
    if (updatedImages.length > 0) {
      updatedImages[0].isMain = true;
    }
    
    setImages(updatedImages);
    notifyImagesChange(updatedImages);
    
    // Cleanup object URL
    const removedImage = images.find(img => img.id === id);
    if (removedImage) {
      URL.revokeObjectURL(removedImage.preview);
    }
  };

  // Set main image
  const setMainImage = (id: string) => {
    const updatedImages = images.map(img => ({
      ...img,
      isMain: img.id === id
    }));
    setImages(updatedImages);
    notifyImagesChange(updatedImages);
  };

  // Drag and drop reordering
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleDragOverReorder = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newImages = [...images];
    const draggedImage = newImages[draggedIndex];
    
    // Remove dragged item
    newImages.splice(draggedIndex, 1);
    
    // Insert at new position
    newImages.splice(index, 0, draggedImage);
    
    // Update main image status
    newImages.forEach((img, idx) => {
      img.isMain = idx === 0;
    });
    
    setImages(newImages);
    setDraggedIndex(index);
    notifyImagesChange(newImages);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
          <Camera className="w-4 h-4 text-blue-500" />
          <span>Add Photos</span>
          <span className="text-xs font-normal text-gray-500">
            ({images.length}/{maxImages})
          </span>
        </label>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-blue-700 leading-relaxed">
              <p className="font-medium mb-1">Photo Tips:</p>
              <p className="mb-1">
                • First picture will be your main display image
              </p>
              <p>
                • You can drag and drop to reorder photos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="space-y-3">
        {images.length < maxImages && (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${
              isDragOver
                ? 'border-blue-500 bg-blue-100'
                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className={`w-12 h-12 mx-auto mb-3 ${isDragOver ? 'text-blue-500' : 'text-gray-400'}`} />
            <p className="text-gray-600 text-sm font-medium mb-1">
              {isDragOver ? 'Drop images here' : 'Click to upload or drag and drop'}
            </p>
            <p className="text-gray-500 text-xs">
              Upload up to {maxImages - images.length} more images
            </p>
          </div>
        )}

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/jpg,image/png"
          onChange={(e) => handleFileSelect(e.target.files)}
          className="hidden"
        />

        {/* Image Previews */}
        {images.length > 0 && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div
                key={image.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOverReorder(e, index)}
                className={`relative group rounded-lg overflow-hidden border-2 transition-all duration-200 cursor-move ${
                  image.isMain
                    ? 'border-blue-500 ring-2 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-300'
                } ${draggedIndex === index ? 'opacity-50 scale-95' : ''}`}
              >
                {/* Main Image Badge */}
                {image.isMain && (
                  <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium z-10">
                    Main
                  </div>
                )}

                {/* Drag Handle */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <GripVertical className="w-4 h-4 text-white bg-black bg-opacity-50 rounded p-0.5" />
                </div>

                {/* Remove Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(image.id);
                  }}
                  className="absolute top-2 right-8 opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 hover:bg-red-600 text-white rounded-full p-1 z-10"
                >
                  <X className="w-3 h-3" />
                </button>

                {/* Image */}
                <div className="aspect-square">
                  <Image
                    src={image.preview}
                    alt={`Upload preview ${index + 1}`}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>

                {/* Set as Main Button */}
                {!image.isMain && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMainImage(image.id);
                    }}
                    className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-70 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    Set as Main
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* File Format Info */}
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>JPG</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>PNG</span>
          </div>
          <span className="text-gray-400">•</span>
          <span>Max {maxFileSize}MB per image</span>
        </div>
      </div>
    </div>
  );
};

export default PhotoUploadSection;
