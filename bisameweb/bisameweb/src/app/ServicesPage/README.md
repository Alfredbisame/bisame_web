# ServicesPage Module

This module has been refactored into a modular, maintainable structure with separated concerns.

## Structure

```
ServicesPage/
├── components/
│   ├── ServicesLayout.tsx      # Main layout component
│   ├── ServicesSidebar.tsx     # Sidebar with filters
│   ├── ServicesContent.tsx     # Main content area
│   └── index.ts               # Component exports
├── hooks/
│   └── useServices.ts         # Custom hook for API logic
├── types/
│   └── index.ts              # TypeScript interfaces
├── constants/
│   └── index.ts              # Configuration constants
├── page.tsx                  # Main page component
└── README.md                 # This file
```

## Components

### ServicesLayout
The main layout component that combines the sidebar and content areas.

### ServicesSidebar
Contains all filter components:
- FilterCategory
- PriceRange
- PopularBrands
- PopularTags

### ServicesContent
Handles the main content area including:
- Search and sort functionality
- Loading states
- Error handling
- Products display

## Hooks

### useServices
Custom hook that handles:
- API data fetching with SWR
- URL parameter processing
- Data transformation
- Error handling

## Types

- `Service`: Main service data interface
- `ServiceImage`: Service image interface
- `ServiceSearchParams`: Search parameters interface

## Constants

- Default values for service name, location, and category
- SWR configuration settings

## Usage

The main page component is now much cleaner and focuses only on:
1. Extracting URL parameters
2. Using the custom hook for data fetching
3. Rendering the layout component

This modular structure makes the code more:
- **Maintainable**: Each component has a single responsibility
- **Testable**: Components can be tested in isolation
- **Reusable**: Components can be reused in other parts of the application
- **Developer-friendly**: Clear separation of concerns makes it easier to understand and modify 