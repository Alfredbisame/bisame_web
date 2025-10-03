import React, { useMemo } from 'react';
import { ChevronRightIcon } from '@heroicons/react/24/outline';
import { usePhonesData } from './usePhonesData';
import { Sim, Ram, Storage, Color, Exchange, Condition } from './types';

interface PhoneFormData {
  brand?: string;
  model?: string;
  condition?: string;
  screenSize?: string;
  ram?: string;
  internalStorage?: string;
  color?: string;
  operatingSystem?: string;
  displayType?: string;
  resolution?: string;
  sim?: string;
  cardSlot?: string;
  mainCamera?: string;
  selfieCamera?: string;
  battery?: string;
  exchangePossible?: string;
}

interface PhoneSpecificationFieldsProps {
  formData: PhoneFormData;
  onInputChange: (field: string, value: string) => void;
}

function getConditionOptions(arr: Condition[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.condition)));
}
function getRamOptions(arr: Ram[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.ram)));
}
function getStorageOptions(arr: Storage[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.storage)));
}
function getColorOptions(arr: Color[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.color)));
}
function getSimOptions(arr: Sim[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.sim)));
}
function getExchangeOptions(arr: Exchange[] | undefined): string[] {
  if (!Array.isArray(arr)) return [];
  return Array.from(new Set(arr.map(item => item.exchange)));
}

const PhoneSpecificationFields: React.FC<PhoneSpecificationFieldsProps> = ({ formData, onInputChange }) => {
  const { data, isLoading, isError, refetch } = usePhonesData();

  const phonebrand = useMemo(() => {
    return Array.isArray(data?.phonebrand) ? data.phonebrand : [];
  }, [data?.phonebrand]);

  const brandOptions = useMemo(() => phonebrand.map(pb => pb.brand), [phonebrand]);
  
  const modelOptions = useMemo(() => {
    return formData.brand
      ? (phonebrand.find(pb => pb.brand === formData.brand)?.model.map(m => m.model) || [])
      : [];
  }, [formData.brand, phonebrand]);
  
  const selectedModelObj = useMemo(() => {
    return formData.brand && formData.model
      ? phonebrand.find(pb => pb.brand === formData.brand)?.model.find(m => m.model === formData.model)
      : undefined;
  }, [formData.brand, formData.model, phonebrand]);

  const specifications = useMemo(() => [
    { key: 'brand', label: 'Brand', required: true, options: brandOptions, disabled: isLoading || isError || !brandOptions.length },
    { key: 'model', label: 'Model', required: true, options: modelOptions, disabled: !formData.brand || isLoading || isError || !modelOptions.length },
    { key: 'condition', label: 'Condition', required: true, options: getConditionOptions(selectedModelObj?.condition), disabled: !formData.model || isLoading || isError },
    { key: 'screenSize', label: 'Screen Size (inches)', required: false, options: [selectedModelObj?.screenSize].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'ram', label: 'Ram', required: false, options: getRamOptions(selectedModelObj?.ram), disabled: !formData.model || isLoading || isError },
    { key: 'internalStorage', label: 'Internal Storage', required: true, options: getStorageOptions(selectedModelObj?.storage), disabled: !formData.model || isLoading || isError },
    { key: 'color', label: 'Color', required: true, options: getColorOptions(selectedModelObj?.color), disabled: !formData.model || isLoading || isError },
    { key: 'operatingSystem', label: 'Operating System', required: false, options: [selectedModelObj?.os].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'displayType', label: 'Display Type', required: false, options: [selectedModelObj?.display].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'resolution', label: 'Resolution', required: false, options: [selectedModelObj?.resolution].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'sim', label: 'SIM', required: false, options: getSimOptions(selectedModelObj?.sim), disabled: !formData.model || isLoading || isError },
    { key: 'cardSlot', label: 'Card Slot', required: false, options: [selectedModelObj?.card].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'mainCamera', label: 'Main Camera', required: false, options: [selectedModelObj?.maincamera].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'selfieCamera', label: 'Selfie Camera', required: false, options: [selectedModelObj?.selfie].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'battery', label: 'Battery (mAh)', required: false, options: [selectedModelObj?.battery].filter(Boolean) as string[], disabled: !formData.model || isLoading || isError },
    { key: 'exchangePossible', label: 'Exchange Possible', required: false, options: getExchangeOptions(selectedModelObj?.exchange), disabled: !formData.model || isLoading || isError },
  ], [brandOptions, modelOptions, selectedModelObj, formData.brand, formData.model, isLoading, isError]);

  let statusMessage = null;
  if (isLoading) {
    statusMessage = <div className="text-blue-600 mb-4">Loading phone specifications...</div>;
  } else if (isError) {
    statusMessage = (
      <div className="text-red-600 mb-4 flex items-center gap-2">
        Failed to load phone specifications.
        <button onClick={refetch} className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">Retry</button>
      </div>
    );
  } else if (!phonebrand.length) {
    statusMessage = (
      <div className="text-orange-500 mb-4 flex items-center gap-2">
        No phone data available from the server.
        <button onClick={refetch} className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">Retry</button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {statusMessage}
      {specifications.map((spec) => (
        <label
          key={spec.key}
          htmlFor={spec.key}
          className={`relative border rounded-md text-base font-normal px-4 py-3 flex items-center justify-between transition-all duration-200 cursor-pointer ${
            spec.disabled
              ? 'border-[#cbd9e6] text-[#cbd9e6] bg-blue-50 cursor-not-allowed'
              : 'border-blue-300 text-blue-700 bg-white hover:border-orange-400 hover:bg-orange-50 hover:shadow-md transform hover:-translate-y-0.5'
          }`}
        >
          <select
            id={spec.key}
            name={spec.key}
            value={formData[spec.key as keyof PhoneFormData] || ''}
            onChange={e => onInputChange(spec.key, e.target.value)}
            disabled={spec.disabled}
            className={`w-full bg-transparent focus:outline-none appearance-none pr-6 ${
              spec.disabled 
                ? 'placeholder-[#cbd9e6] cursor-not-allowed' 
                : 'placeholder-[#7a9db9]'
            }`}
            aria-required={spec.required}
          >
            <option value="" disabled>{`Select ${spec.label}${spec.required ? '*' : ''}`}</option>
            {spec.options && spec.options.map((option: string) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          <ChevronRightIcon 
            className={`w-4 h-4 ${
              spec.disabled ? 'text-[#cbd9e6]' : 'text-[#7a9db9]'
            }`} 
          />
        </label>
      ))}
    </div>
  );
};

export default PhoneSpecificationFields;
