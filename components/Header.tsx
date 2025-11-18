
import React from 'react';
import { AirFryerIcon } from './icons/AirFryerIcon';

export const Header: React.FC = () => {
  return (
    <header className="text-center p-6 border-b border-gray-700">
      <div className="flex items-center justify-center gap-4">
        <AirFryerIcon className="w-12 h-12 text-cyan-400" />
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-500">
            Air Fryer Recipe Genius
          </h1>
          <p className="text-gray-400 mt-2">
            Your AI companion for delicious and easy air fryer meals.
          </p>
        </div>
      </div>
    </header>
  );
};
