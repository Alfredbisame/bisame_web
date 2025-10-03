import React from 'react';
import { VehiclePartsFormData } from './VehiclePartsFormTypes';

interface VehiclePartsSelectFieldsProps {
  formData: VehiclePartsFormData;
  onInputChange: (field: keyof VehiclePartsFormData, value: string) => void;
  getOptions: (field: keyof VehiclePartsFormData) => { label: string; value: string }[];
  isLoading: boolean;
  error: { message: string } | undefined;
}

const VehiclePartsSelectFields: React.FC<VehiclePartsSelectFieldsProps> = ({ formData, onInputChange, getOptions, isLoading, error }) => (
  <>
    {isLoading && <div className="text-blue-500">Loading vehicle parts data...</div>}
    {error && <div className="text-red-500">{error.message}</div>}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Type */}
      <label className="flex flex-col">
        <span className="mb-1 font-medium text-blue-700">Type*</span>
        <select
          name="type"
          value={formData.type}
          onChange={e => onInputChange('type', e.target.value)}
          required
          className={`border border-blue-300 rounded-md px-4 py-3 text-blue-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 ${!isLoading && !error ? 'cursor-pointer' : ''}`}
          disabled={isLoading || !!error}
        >
          <option value="">Select Type</option>
          {getOptions('type').map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>
      {/* Subtype */}
      <label className="flex flex-col">
        <span className="mb-1 font-medium text-blue-700">Subtype</span>
        <select
          name="subtype"
          value={formData.subtype}
          onChange={e => onInputChange('subtype', e.target.value)}
          className={`border border-blue-300 rounded-md px-4 py-3 text-blue-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 ${formData.type && getOptions('subtype').length > 0 ? 'cursor-pointer' : ''}`}
          disabled={!formData.type || getOptions('subtype').length === 0 || isLoading || !!error}
        >
          <option value="">Select Subtype</option>
          {getOptions('subtype').map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>
      {/* Make */}
      <label className="flex flex-col">
        <span className="mb-1 font-medium text-blue-700">Make*</span>
        <select
          name="make"
          value={formData.make}
          onChange={e => onInputChange('make', e.target.value)}
          required
          className={`border border-blue-300 rounded-md px-4 py-3 text-blue-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 ${!isLoading && !error ? 'cursor-pointer' : ''}`}
          disabled={isLoading || !!error}
        >
          <option value="">Select Make</option>
          {getOptions('make').map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>
      {/* Model */}
      <label className="flex flex-col">
        <span className="mb-1 font-medium text-blue-700">Model</span>
        <select
          name="model"
          value={formData.model}
          onChange={e => onInputChange('model', e.target.value)}
          className={`border border-blue-300 rounded-md px-4 py-3 text-blue-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 ${formData.make && getOptions('model').length > 0 ? 'cursor-pointer' : ''}`}
          disabled={!formData.make || getOptions('model').length === 0 || isLoading || !!error}
        >
          <option value="">Select Model</option>
          {getOptions('model').map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>
      {/* Condition */}
      <label className="flex flex-col">
        <span className="mb-1 font-medium text-blue-700">Condition*</span>
        <select
          name="condition"
          value={formData.condition}
          onChange={e => onInputChange('condition', e.target.value)}
          required
          className={`border border-blue-300 rounded-md px-4 py-3 text-blue-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 ${!isLoading && !error ? 'cursor-pointer' : ''}`}
          disabled={isLoading || !!error}
        >
          <option value="">Select Condition</option>
          {getOptions('condition').map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>
    </div>
  </>
);

export default VehiclePartsSelectFields; 