
import React from 'react';
import type { Recipe } from '../types';

interface RecipeDisplayProps {
  recipe: Recipe;
  images: string[];
}

const IngredientIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M15.5 2.1a.5.5 0 0 1 .4.2l1.9 2.7a.5.5 0 0 1-.2.7l-2.4 1.7a.5.5 0 0 1-.6-.2l-1.9-2.7a.5.5 0 0 1 .2-.7l2.6-1.7ZM12.7 8.2a.5.5 0 0 1 .4.2l1.9 2.7a.5.5 0 0 1-.2.7l-2.4 1.7a.5.5 0 0 1-.6-.2l-1.9-2.7a.5.5 0 0 1 .2-.7l2.6-1.7Z" />
        <path fillRule="evenodd" d="m.8 8.8 2.6-1.7A.5.5 0 0 1 4 7.3l1.9 2.7a.5.5 0 0 1-.2.7L3.3 12.4a.5.5 0 0 1-.6-.2L.8 9.5a.5.5 0 0 1 0-.7Zm4.8 5.4 2.6-1.7a.5.5 0 0 1 .6.2l1.9 2.7a.5.5 0 0 1-.2.7l-2.4 1.7a.5.5 0 0 1-.6-.2l-1.9-2.7a.5.5 0 0 1 .2-.7Z" clipRule="evenodd" />
    </svg>
);

const InstructionIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M2.5 3A1.5 1.5 0 0 0 1 4.5v11A1.5 1.5 0 0 0 2.5 17h11a1.5 1.5 0 0 0 1.5-1.5v-2.813a.5.5 0 0 0-.276-.447l-2.063-.917a.5.5 0 0 0-.642.15l-1.388 2.083a.5.5 0 0 1-.74.156L6.5 14.5l-2.083 1.388a.5.5 0 0 1-.58-.086L2.5 14.5V4.5Zm3.5-.5a.5.5 0 0 0 0 1h8a.5.5 0 0 0 0-1h-8ZM5 6.5a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5Zm0 3a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5Z" clipRule="evenodd" />
    </svg>
);


export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, images }) => {
  return (
    <div className="mt-8 space-y-8 animate-fade-in">
      <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-sm">
        <h2 className="text-3xl font-bold text-cyan-400">{recipe.title}</h2>
        <p className="mt-2 text-gray-300">{recipe.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-sm">
          <h3 className="flex items-center gap-2 text-2xl font-semibold text-teal-400 mb-4">
            <IngredientIcon className="w-6 h-6"/>
            Ingredients
          </h3>
          <ul className="space-y-2 list-inside">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-start text-gray-300">
                <span className="text-teal-400 mr-2">&#8226;</span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-sm">
          <h3 className="flex items-center gap-2 text-2xl font-semibold text-teal-400 mb-4">
            <InstructionIcon className="w-6 h-6"/>
            Instructions
          </h3>
          <ol className="space-y-3 text-gray-300">
            {recipe.instructions.map((step, index) => (
              <li key={index} className="flex">
                <span className="bg-teal-500 text-gray-900 rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm mr-3 flex-shrink-0">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-lg shadow-lg backdrop-blur-sm">
        <h3 className="text-2xl font-semibold text-cyan-400 mb-4">Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((imgSrc, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md aspect-square">
              <img
                src={imgSrc}
                alt={`Generated image ${index + 1} for ${recipe.title}`}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
