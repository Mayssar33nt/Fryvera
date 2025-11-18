
import React from 'react';
import { RECIPE_CATEGORIES } from '../constants';
import type { RecipeCategory } from '../types';

interface CategorySelectorProps {
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  disabled: boolean;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onCategoryChange,
  disabled,
}) => {
  return (
    <div className="w-full">
      <label htmlFor="category-select" className="block text-sm font-medium text-gray-400 mb-2">
        Select a Recipe Category
      </label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        disabled={disabled}
        className="block w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {RECIPE_CATEGORIES.map((category: RecipeCategory) => (
          <option key={category.id} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
};
