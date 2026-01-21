
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-serif text-2xl">V</span>
            </div>
            <span className="text-2xl font-serif font-bold text-amber-900 tracking-tight">Vidhi Lakdaghani</span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-600">
            <a href="#hero" className="hover:text-amber-600 transition-colors">Home</a>
            <a href="#about" className="hover:text-amber-600 transition-colors">Our Quality</a>
            <a href="#locations" className="hover:text-amber-600 transition-colors">Find Us</a>
          </div>
          <a 
            href="#locations"
            className="bg-amber-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-700 transition-all shadow-md hover:shadow-lg"
          >
            Visit Store
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
