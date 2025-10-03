# BuySellPage - Modular Component Structure

This directory contains a refactored, modular version of the BuySellPage.

## Structure

```
BuySellPage/
├── components/
│   ├── index.ts              # Component exports
│   ├── BuySellLayout.tsx     # Main layout component
│   ├── Sidebar.tsx           # Sidebar with filters
│   ├── MainContent.tsx       # Main content area
│   ├── LoadingSpinner.tsx    # Loading state component
│   ├── ErrorMessage.tsx      # Error state component
│   └── EmptyState.tsx        # Empty state component
├── hooks/
│   └── useProducts.ts        # Custom hook for data fetching
├── constants.ts              # Default values and configuration
├── types.ts                  # TypeScript interfaces
├── page.tsx                  # Main page component
└── README.md                 # This file
```

## Components

### BuySellLayout
Main layout component that orchestrates the sidebar and main content area.

### Sidebar
Contains all filter components (PriceRange, PopularBrands, PopularTags).

### MainContent
Handles the main content area including search, filters, and product display with proper state management.

### LoadingSpinner
Reusable loading spinner component.

### ErrorMessage
Reusable error message component.

### EmptyState
Handles empty state display with contextual messages.

## Hooks

### useProducts
Custom hook that handles:
- API data fetching with SWR
- URL parameter processing
- Data transformation
- Error handling

## Benefits

1. **Separation of Concerns**: Each component has a single responsibility
2. **Reusability**: Components can be easily reused across the application
3. **Maintainability**: Easier to maintain and debug individual components
4. **Testability**: Each component can be tested in isolation
5. **Developer Experience**: Cleaner imports and better code organization
6. **Type Safety**: Proper TypeScript interfaces for all components

``` 