
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CategorySelector } from './components/CategorySelector';
import { Loader } from './components/Loader';
import { RecipeDisplay } from './components/RecipeDisplay';
import { RECIPE_CATEGORIES } from './constants';
import type { Recipe } from './types';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(RECIPE_CATEGORIES[0].name);
  const [dishName, setDishName] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setRecipe(null);
    setImages([]);

    try {
      // Dynamically import the service only when needed
      const { generateRecipe, generateImages } = await import('./services/geminiService');

      const generatedRecipe = await generateRecipe(selectedCategory, dishName);
      setRecipe(generatedRecipe);

      // Only generate images if the recipe was generated successfully
      if (!generatedRecipe.title.startsWith("Error:")) {
        const generatedImages = await generateImages(generatedRecipe.title);
        setImages(generatedImages);
      }
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred. Please check the console for details and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategory, dishName]);

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-gray-800/30 p-6 md:p-8 rounded-xl shadow-2xl border border-gray-700/50 backdrop-blur-md">
          <p className="text-center text-gray-300 mb-6">
            Choose a category or enter a specific dish name, and let our AI craft a unique air fryer recipe for you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <CategorySelector
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              disabled={isLoading}
            />
            <div className="w-full">
              <label htmlFor="dish-name" className="block text-sm font-medium text-gray-400 mb-2">
                Dish Name (Optional)
              </label>
              <input
                id="dish-name"
                type="text"
                value={dishName}
                onChange={(e) => setDishName(e.target.value)}
                disabled={isLoading}
                placeholder="e.g. Buffalo Chicken Wings"
                className="block w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-md shadow-sm placeholder-gray-500 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white font-bold py-3 px-8 rounded-md shadow-lg transform transition-all duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:saturate-50"
          >
            {isLoading ? 'Generating Recipe...' : 'Generate Recipe'}
          </button>
        </div>

        <div className="mt-8 max-w-5xl mx-auto">
          {isLoading && <Loader />}
          {error && <div className="text-center p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-lg">{error}</div>}
          {!isLoading && recipe && <RecipeDisplay recipe={recipe} images={images} />}
        </div>
      </main>
    </div>
  );
};

export default App;
