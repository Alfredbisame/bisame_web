interface EmptyStateProps {
  category: string | null;
  subcategory: string | null;
}

const EmptyState = ({ category, subcategory }: EmptyStateProps) => {
  const getMessage = () => {
    if (category) {
      if (subcategory) {
        return `No products found for ${subcategory} in ${category}`;
      }
      return `No products found for ${category}`;
    }
    return "Please select a category to view products";
  };

  return (
    <div className="text-center py-10">
      <p className="text-gray-500 text-lg">
        {getMessage()}
      </p>
    </div>
  );
};

export default EmptyState; 