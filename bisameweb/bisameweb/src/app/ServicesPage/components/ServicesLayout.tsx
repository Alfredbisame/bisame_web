import ServicesSidebar from './ServicesSidebar';
import ServicesContent from './ServicesContent';
import { Service } from '../types';

interface ServicesLayoutProps {
  services: Service[] | undefined;
  error: Error | null;
  isLoading: boolean;
  hasData: boolean;
  name: string;
  location: string;
  category?: string;
  subcategory?: string;
  child?: string;
}

const ServicesLayout = ({ 
  services, 
  error, 
  isLoading, 
  hasData, 
  name, 
  location,
  category,
  subcategory,
  child
}: ServicesLayoutProps) => {
  return (
    <main className="min-h-screen">
      <div className="flex flex-col md:flex-row gap-4 p-4 px-4 md:px-52">
        <ServicesSidebar />
        <ServicesContent 
          services={services}
          error={error}
          isLoading={isLoading}
          hasData={hasData}
          name={name}
          location={location}
          category={category}
          subcategory={subcategory}
          child={child}
        />
      </div>
    </main>
  );
};

export default ServicesLayout; 