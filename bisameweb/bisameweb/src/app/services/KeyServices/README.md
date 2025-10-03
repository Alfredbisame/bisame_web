# KeyServices Hook

This directory contains the `useKeyServiceData` hook for fetching key service data based on selected categories.

## Usage

```tsx
import { useKeyServiceData } from '@/app/services/KeyServices';
import { usePostServiceFormContext } from '@/app/components/PostAd/PostServiceFormComponents/FormContext';

const MyComponent = () => {
  const { selectedService } = usePostServiceFormContext();
  const { data, error, isLoading, isReady } = useKeyServiceData(selectedService);

  if (!isReady) {
    return <div>Please select a service category</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h3>Tags for {data?.main} - {data?.sub} - {data?.child}</h3>
      <ul>
        {data?.tags.map((tag, index) => (
          <li key={index}>{tag}</li>
        ))}
      </ul>
    </div>
  );
};
```

## API Response Structure

The API returns data in the following format:

```json
{
  "main": "Building Skills",
  "sub": "Carpentry", 
  "child": "Cabinet Making",
  "tags": [
    "Generator Repairer",
    "Rewinding",
    "Generator Maintenance",
    "generator services"
  ]
}
```

## Hook Return Values

- `data`: The response data from the API
- `error`: Any error that occurred during the request
- `isLoading`: Boolean indicating if the request is in progress
- `mutate`: Function to manually revalidate the data
- `isReady`: Boolean indicating if all required parameters are available 