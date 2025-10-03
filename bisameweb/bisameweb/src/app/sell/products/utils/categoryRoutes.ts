/**
 * Category route mapping utilities
 * Handles the mapping of category names to their corresponding routes
 */

const categoryRouteMap: Record<string, string> = {
  Buses: '/Buses',
  Cars: '/CarsPage',
  Bathbody: '/BathPage',
  Bags: '/BagsPage',
  CleaningAccessories: '/CleaningAccessoriesPage',
  AutoMechanic: '/AutoMechanicPage',
  Clothing: '/ClothingPage',
  AutoMechanicHeavy: '/AutoMechanicHeavyPage',
  Furniture: '/FurniturePage',
  Jewelry: '/JewelryPage',
  Pets: '/PetsPage',
  RealEstate: '/RealEstatePage',
  Shoes: '/ShoesPage',
  // Add more special cases as needed
};

// Shared edge cases for multi-word categories
const edgeCases: Record<string, string> = {
  'commercial property for sale': '/CommercialPropertySalePage',
  'commercial property for rent': '/CommercialPropertyRentPage',
  'house & apartments for rent': '/HouseRentPage',
  'house & apartments for sale': '/HouseSalePage',
  'lands & plots for sale': '/LandSalePage',
  'lands & plots for rent': '/LandRentalPage',
  'vehicle parts & accessories': '/VehiclePartsPage',
  'motorbikes & scooters': '/MotorbikesPage',
  'hair beauty': '/HairPage',
  'make-up': '/MakeUpPage',
  'printer & scanners': '/PrinterScannerPage',
  'laptops & computers': '/LaptopsComputersPage',
  'tv & dvd equipment': '/TVDVDPage',
  'smart watches & trackers': '/SmartWatchesPage',
  'wedding wear': '/WeddingWearPage',
  'short let': '/ShortLetPage',
  'event centers, venues & workstations': '/EventCenterPage',
  'skincare': '/SkinCarePage',
};

/**
 * Maps category names to their corresponding routes
 * Handles special cases and edge cases for multi-word categories
 */
export function getCategoryRoute(categoryName: string): string {
  // Handle specific edge cases for multi-word categories
  const lower = categoryName.toLowerCase();

  // Check for edge cases first
  if (edgeCases[lower]) {
    return edgeCases[lower];
  }
  
  // Remove spaces and capitalize for mapping
  const normalized = categoryName.replace(/\s+/g, '');
  return categoryRouteMap[normalized] || `/${normalized.charAt(0).toUpperCase() + normalized.slice(1)}Page`;
}

/**
 * Validates if a category route exists
 */
export function isValidCategoryRoute(categoryName: string): boolean {
  // Check if the category name exists in the edge cases
  const lower = categoryName.toLowerCase();

  if (edgeCases[lower]) {
    return true;
  }

  // Check if the normalized category name exists in the main category map
  const normalized = categoryName.replace(/\s+/g, '');
  return categoryRouteMap.hasOwnProperty(normalized);
}
