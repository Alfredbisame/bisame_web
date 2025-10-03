import React from 'react';
import { ServiceData } from './useServiceData';
import { ServiceSelection } from './useServiceSelector';
import { ServiceButton } from './ServiceButton';

interface ServiceGridProps {
  services: ServiceData[];
  selectedService: ServiceSelection | null;
  onServiceSelect: (selection: ServiceSelection) => void;
  className?: string;
}

export const ServiceGrid: React.FC<ServiceGridProps> = ({
  services,
  selectedService,
  onServiceSelect,
  className = '',
}) => {
  const isServiceSelected = (
    category: string, 
    subcategory: string, 
    childcategory: string
  ): boolean => {
    if (!selectedService) return false;
    
    return (
      selectedService.category === category &&
      selectedService.subcategory === subcategory &&
      selectedService.childcategory === childcategory
    );
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {services.map((service) => (
        <div key={service.category} className="space-y-4">
          <div className="border-b border-gray-200 pb-2">
            <h3 className="text-lg font-semibold text-gray-900">
              {service.category}
            </h3>
            <p className="text-sm text-gray-500">
              {service.subtotal} subcategories available
            </p>
          </div>
          
          <div className="space-y-4">
            {service.sub.map((subcategory) => (
              <div key={subcategory.subcategory} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-md font-medium text-gray-800">
                    {subcategory.subcategory}
                  </h4>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {subcategory.childtotal} options
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {subcategory.childcategory.map((childcategory) => (
                    <ServiceButton
                      key={childcategory.childcategory}
                      service={service}
                      subcategory={subcategory}
                      childcategory={childcategory}
                      isSelected={isServiceSelected(
                        service.category,
                        subcategory.subcategory,
                        childcategory.childcategory
                      )}
                      onSelect={onServiceSelect}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}; 