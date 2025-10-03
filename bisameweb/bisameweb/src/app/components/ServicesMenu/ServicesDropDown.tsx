"use client";

import { useState, useRef, useEffect, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import Service from './Service';
import useSWR from 'swr';

// Define types for the API response
interface Category {
  _id: { $oid: string };
  id: string;
  category: string;
  sub: unknown[]; 
}

type ServiceName = string;

const fetcher = async (url: string) => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  
  return await response.json();
};

const ServicesDropDown = () => {
  const [activeService, setActiveService] = useState<ServiceName | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  // Fetch service categories using SWR
  const { data: categoriesData, error, isLoading } = useSWR('/api/category/service', fetcher);
  
  useEffect(() => {
    setIsVisible(true);
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveService(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleServiceClick = (serviceName: ServiceName) => {
    setActiveService(activeService === serviceName ? null : serviceName);
  };
  
  // Show loading state
  if (isLoading) {
    return (
      <div
        className={`
          flex transform transition-all duration-500 ease-in-out
          ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}
        `}
        ref={dropdownRef}
      >
        <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
          <p className="text-gray-500">Loading services...</p>
        </div>
      </div>
    );
  }
  
  // Show error state
  if (error) {
    return (
      <div
        className={`
          flex transform transition-all duration-500 ease-in-out
          ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}
        `}
        ref={dropdownRef}
      >
        <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
          <p className="text-red-500">Error loading services</p>
        </div>
      </div>
    );
  }

  // Extract only main categories from the API response
  const services = categoriesData ? categoriesData.map((category: Category) => ({
    name: category.category,
    id: category.id,
    hasSubmenu: category.sub && category.sub.length > 0
  })) : [];
  
  // Fallback to static data if API data is not available
  const fallbackServices = [
    { name: "Web Development", hasSubmenu: true },
    { name: "Mobile App Development", hasSubmenu: true },
    { name: "Digital Marketing", hasSubmenu: true },
    { name: "E-commerce Solutions", hasSubmenu: true },
    { name: "Cloud Services", hasSubmenu: true },
    { name: "Cyber Security", hasSubmenu: true },
    { name: "Data Analytics", hasSubmenu: true },
    { name: "Artificial Intelligence", hasSubmenu: true },
    { name: "IT Consulting", hasSubmenu: true },
    { name: "Network Services", hasSubmenu: true },
    { name: "Database Management", hasSubmenu: true }
  ];

  // Use API data if available, otherwise use fallback
  const servicesList = services.length > 0 ? services : fallbackServices;

  return (
    <div
      className={`
        flex transform transition-all duration-500 ease-in-out
        ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'} relative
      `}
      ref={dropdownRef}
    >
      <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
        <ul className="space-y-2 text-gray-700">
          {servicesList.map((service: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<unknown>> | Iterable<ReactNode> | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<unknown>> | Iterable<ReactNode> | null | undefined> | null | undefined; hasSubmenu: boolean; id?: string }, index: Key | null | undefined) => (
            <li
              key={service.id ? String(service.id) : service.name ? String(service.name) : String(index)}
              className={`
                flex justify-between items-center p-2 rounded-md cursor-pointer
                transform transition-all duration-300 ease-in-out
                hover:bg-orange-50 hover:translate-x-1
                ${activeService === service.name ? 'bg-orange-50 translate-x-2' : ''}
              `}
              onClick={(e) => {
                e.stopPropagation() 
                 handleServiceClick(service.name as string)}}
            >
              <span>{service.name}</span>
            {service.hasSubmenu && (
              <FaChevronRight
                className={`
                  text-sm transition-transform duration-300 ease-in-out
                  ${activeService === service.name ? 'rotate-90 text-orange-500' : ''}
                `}
              />
            )}
            
             {/* Render submenu directly inside the list item when active */}
             {activeService === service.name && activeService && (
              <div 
                className="absolute left-full top-0"
                onClick={(e) => e.stopPropagation()} // Stop propagation
              >
                <Service
                  serviceName={activeService}
                  categoryId={services.find((s: { name: string; }) => s.name === activeService)?.id}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
};

export default ServicesDropDown;



// "use client";
// import { useState, useRef, useEffect } from 'react';
// import { FaChevronRight } from 'react-icons/fa';
// import Service from './Service';
// import { servicesData } from './ServicesData';

// const services: { name: ServiceName, hasSubmenu: boolean }[] = [
//   { name: "Web Development", hasSubmenu: true },
//   { name: "Mobile App Development", hasSubmenu: true },
//   { name: "Digital Marketing", hasSubmenu: true },
//   { name: "E-commerce Solutions", hasSubmenu: true },
//   { name: "Cloud Services", hasSubmenu: true },
//   { name: "Cyber Security", hasSubmenu: true },
//   { name: "Data Analytics", hasSubmenu: true },
//   { name: "Artificial Intelligence", hasSubmenu: true },
//   { name: "IT Consulting", hasSubmenu: true },
//   { name: "Network Services", hasSubmenu: true },
//   { name: "Database Management", hasSubmenu: true }
// ];

// type ServiceName = keyof typeof servicesData;

// const ServicesDropDown = () => {
//   const [activeService, setActiveService] = useState<ServiceName | null>(null);
//   const [isVisible, setIsVisible] = useState(false);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     setIsVisible(true);
//     const handleClickOutside = (event: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//         setActiveService(null);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => document.removeEventListener('mousedown', handleClickOutside);
//   }, []);

//   const handleServiceClick = (serviceName: ServiceName) => {
//     setActiveService(activeService === serviceName ? null : serviceName);
//   };

//   return (
//     <div 
//       className={`
//         flex transform transition-all duration-500 ease-in-out
//         ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}
//       `} 
//       ref={dropdownRef}
//     >
//       <div className="w-64 p-4 bg-white shadow-lg backdrop-blur-sm rounded-sm">
//         <ul className="space-y-2 text-gray-700">
//           {services.map((service, index) => (
//             <li
//               key={index}
//               className={`
//                 flex justify-between items-center p-2 rounded-md cursor-pointer
//                 transform transition-all duration-300 ease-in-out
//                 hover:bg-orange-50 hover:translate-x-1
//                 ${activeService === service.name ? 'bg-orange-50 translate-x-2' : ''}
//               `}
//               onClick={() => handleServiceClick(service.name)}
//             >
//               <span>{service.name}</span>
//               <FaChevronRight
//                 className={`
//                   text-sm transition-transform duration-300 ease-in-out
//                   ${activeService === service.name ? 'rotate-90 text-orange-500' : ''}
//                 `}
//               />
//             </li>
//           ))}
//         </ul>
//       </div>
//       <div className={`
//         transform transition-all duration-300 ease-in-out
//         ${activeService ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}
//       `}>
//         {activeService && <Service serviceName={activeService} />}
//       </div>
//     </div>
//   );
// };


// export default ServicesDropDown;
