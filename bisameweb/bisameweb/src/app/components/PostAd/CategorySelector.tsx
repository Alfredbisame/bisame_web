'use client';

import CategoryButton from './CategorySelectorComponents/CategoryButton';
import CategoryModal from './CategorySelectorComponents/CategoryModal';
import { useCategorySelector } from './CategorySelectorComponents/useCategorySelector';
import { useCategoryData, findSubcategoryById } from './CategorySelectorComponents/useCategoryData';

export interface Category {
  id: string;
  name: string;
}

interface CategorySelectorProps {
  selectedCategory: Category | null;
  onSelect: (category: Category) => void;
}

const CategorySelector = ({ selectedCategory, onSelect }: CategorySelectorProps) => {
  const { data } = useCategoryData();
  const {
    isOpen,
    searchTerm,
    selectedMainCategory,
    viewMode,
    filteredCategories,
    handleCategorySelect,
    handleMainCategoryClick,
    handleBackToCategories,
    openModal,
    closeModal,
    setSearchTerm,
    loading,
    error,
  } = useCategorySelector({
    onSelect: (categoryId: string) => {
      // Use the full category data to find the subcategory by id
      const found = findSubcategoryById(data, categoryId);
      if (found) {
        onSelect({ id: found.id, name: found.category });
      }
    },
  });

  return (
    <>
      <CategoryButton 
        selectedCategory={selectedCategory ? selectedCategory.name : ''} 
        onOpen={openModal}
      />
      <CategoryModal
        isOpen={isOpen}
        searchTerm={searchTerm}
        selectedMainCategory={selectedMainCategory}
        viewMode={viewMode}
        filteredCategories={filteredCategories}
        selectedCategory={selectedCategory ? selectedCategory.name : ''}
        loading={loading}
        error={error}
        onClose={closeModal}
        onSearchChange={setSearchTerm}
        onBackToCategories={handleBackToCategories}
        onMainCategoryClick={handleMainCategoryClick}
        onCategorySelect={handleCategorySelect}
      />
    </>
  );
};

export default CategorySelector;
