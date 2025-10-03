import React from 'react';
import { PostServiceFormProvider, usePostServiceForm } from '../PostServiceFormComponents';
import PostAdHeader from '../PostAdHeader';
import LocationSelector from '../LocationSelector';
import PhotoUploadSection from '../PhotoUploadSection';
import SubmitButton from '../SubmitButton';
import { ServiceCategorySelector } from './ServiceCategorySelector';
import FormLayout from '../PostServiceFormComponents/FormLayout';
import FormProgressIndicator from '../PostServiceFormComponents/FormProgressIndicator';
import { FormSummary } from '../PostServiceFormComponents/FormSummary';
import { ServiceSelection } from './useServiceSelector';
import { UploadedImage } from '../PostServiceFormComponents/usePostAdForm';

interface PostServiceFormProps {
  onBack?: () => void;
  onServiceSelect?: (service: ServiceSelection) => void;
  onLocationSelect?: (location: string) => void;
  onSubmit?: (data: { service: ServiceSelection; location: string; images: UploadedImage[] }) => void;
  onClear?: () => Promise<boolean> | void;
  className?: string;
}

const PostServiceFormContent: React.FC<PostServiceFormProps> = ({
  onBack,
  onServiceSelect,
  onLocationSelect,
  onSubmit,
  onClear,
}) => {
  const {
    selectedService,
    selectedLocation,
    images,
    isSubmitting,
    handleServiceSelect,
    handleLocationSelect,
    handleImagesChange,
    handleClearForm,
    handleBack,
  } = usePostServiceForm({
    onBack,
    onServiceSelect,
    onLocationSelect,
    onSubmit,
    onClear,
  });

  const isFormValid = Boolean(selectedService && selectedLocation && images.length > 0);
  const getProgressPercentage = () => {
    let progress = 0;
    if (selectedService) progress += 33;
    if (selectedLocation) progress += 33;
    if (images.length > 0) progress += 34;
    return progress;
  };

  return (
    <FormLayout>
      <PostAdHeader onClear={handleClearForm} onBack={handleBack} />
      <main className="bg-white rounded-xl shadow-xl border border-gray-100 p-8 mt-4 mx-4 mb-8">
        <div className="flex flex-col space-y-6">
          <ServiceCategorySelector
            selectedService={selectedService}
            onServiceSelect={handleServiceSelect}
          />
          <LocationSelector
            selectedLocation={selectedLocation}
            onSelect={handleLocationSelect}
          />
          <PhotoUploadSection
            onImagesChange={handleImagesChange}
            maxImages={10}
            maxFileSize={5}
          />
          <SubmitButton
            isEnabled={isFormValid}
            isLoading={isSubmitting}
            text={isSubmitting ? "Processing..." : "Next"}
            onClick={() => {
              if (isFormValid && onSubmit) {
                onSubmit({
                  service: selectedService!,
                  location: selectedLocation,
                  images: images,
                });
              }
            }}
          />
        </div>
        <FormProgressIndicator
          selectedCategory={selectedService ? `${selectedService.category} > ${selectedService.subcategory} > ${selectedService.childcategory}` : ''}
          selectedLocation={selectedLocation}
          imagesCount={images.length}
          getProgressPercentage={getProgressPercentage}
        />
        <FormSummary
          selectedService={selectedService}
          selectedLocation={selectedLocation}
          images={images}
        />
      </main>
    </FormLayout>
  );
};

export const PostServiceForm: React.FC<PostServiceFormProps> = (props) => {
  return (
    <PostServiceFormProvider>
      <PostServiceFormContent {...props} />
    </PostServiceFormProvider>
  );
};