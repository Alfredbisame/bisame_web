import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UploadedImage } from './usePostAdForm';

interface ServiceSelection {
  category: string;
  subcategory: string;
  childcategory: string;
}

interface PostServiceFormContextType {
  selectedService: ServiceSelection | null;
  setSelectedService: (service: ServiceSelection | null) => void;
  selectedLocation: string;
  setSelectedLocation: (location: string) => void;
  images: UploadedImage[];
  setImages: (images: UploadedImage[]) => void;
  clearForm: () => void;
}

const PostServiceFormContext = createContext<PostServiceFormContextType | undefined>(undefined);

export const PostServiceFormProvider = ({ children }: { children: ReactNode }) => {
  const [selectedService, setSelectedService] = useState<ServiceSelection | null>(null);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [images, setImages] = useState<UploadedImage[]>([]);

  const clearForm = () => {
    setSelectedService(null);
    setSelectedLocation('');
    setImages([]);
  };

  return (
    <PostServiceFormContext.Provider value={{ 
      selectedService, 
      setSelectedService, 
      selectedLocation, 
      setSelectedLocation, 
      images, 
      setImages, 
      clearForm 
    }}>
      {children}
    </PostServiceFormContext.Provider>
  );
};

export const usePostServiceFormContext = () => {
  const context = useContext(PostServiceFormContext);
  if (!context) {
    throw new Error('usePostServiceFormContext must be used within a PostServiceFormProvider');
  }
  return context;
}; 