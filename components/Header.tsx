
import React from 'react';
import { LeafIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="py-4 px-6">
      <div className="container mx-auto flex items-center justify-center text-center">
        <LeafIcon className="w-8 h-8 text-green-600 mr-3" />
        <h1 className="text-3xl font-bold font-lexend text-gray-800 tracking-tight">
          AgriMind <span className="text-green-600">AI</span>
        </h1>
      </div>
      <p className="text-center text-gray-500 mt-1">Your AI partner in sustainable farming</p>
    </header>
  );
};

export default Header;
