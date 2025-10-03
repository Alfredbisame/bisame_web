import { useState } from 'react';
import { usePostServiceFormContext } from './FormContext';

export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  isMain?: boolean;
}

export interface ServiceSelection {
  category: string;
  subcategory: string;
  childcategory: string;
}

export interface PostServiceFormData {
  service: ServiceSelection;
  location: string;
  images: UploadedImage[];
}

export interface PostServiceFormCallbacks {
  onClear?: () => Promise<boolean> | void;
  onServiceSelect?: (service: ServiceSelection) => void;
  onLocationSelect?: (location: string) => void;
  onBack?: () => void;
  onSubmit?: (data: PostServiceFormData) => void;
}

export const usePostServiceForm = (callbacks: PostServiceFormCallbacks) => {
  const {
    selectedService,
    setSelectedService,
    selectedLocation,
    setSelectedLocation,
    images,
    setImages,
    clearForm,
  } = usePostServiceFormContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceSelect = (service: ServiceSelection) => {
    setSelectedService(service);
    callbacks.onServiceSelect?.(service);
  };

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    callbacks.onLocationSelect?.(location);
  };

  const handleImagesChange = (hasImages: boolean, uploadedImages?: UploadedImage[]) => {
    if (uploadedImages) {
      setImages(uploadedImages);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedService && selectedLocation && images.length > 0) {
      setIsSubmitting(true);
      try {
        await callbacks.onSubmit?.({
          service: selectedService,
          location: selectedLocation,
          images: images,
        });
      } catch (error) {
        console.error('Error submitting form:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleClearForm = async () => {
    const result = await callbacks.onClear?.();
    // Only clear the form if the callback returns true (user confirmed) or if no callback is provided
    if (result !== false) {
      clearForm();
      images.forEach(image => {
        URL.revokeObjectURL(image.preview);
      });
    }
  };

  const handleBack = () => {
    callbacks.onBack?.();
  };

  return {
    selectedService,
    selectedLocation,
    images,
    isSubmitting,
    handleServiceSelect,
    handleLocationSelect,
    handleImagesChange,
    handleSubmit,
    handleClearForm,
    handleBack,
  };
};