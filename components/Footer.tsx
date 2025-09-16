
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-4 mt-8">
      <div className="container mx-auto text-center text-sm text-gray-400">
        <p>&copy; {currentYear} AgriMind AI. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
