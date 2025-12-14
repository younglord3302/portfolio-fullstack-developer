import React from 'react';
import { DEV_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-darker border-t border-gray-800 py-8">
      <div className="container mx-auto px-6 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} {DEV_NAME}. All rights reserved.</p>
        <p className="mt-2 flex items-center justify-center gap-1">
          Built with React, Tailwind & <span className="text-primary">Gemini API</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
