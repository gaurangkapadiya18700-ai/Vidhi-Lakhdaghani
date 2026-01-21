
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-amber-950 text-amber-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 border-b border-amber-900/50 pb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white font-serif text-xl">V</span>
              </div>
              <span className="text-2xl font-serif font-bold text-white">Vidhi Lakdaghani</span>
            </div>
            <p className="text-amber-200/60 leading-relaxed font-light">
              Traditional methods for modern health. Bringing the purity of wood-pressed oils to every household in Surat.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-amber-200/60">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">Quality Standards</a></li>
              <li><a href="#locations" className="hover:text-amber-400 transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Our Promise</h4>
            <p className="text-amber-200/60 font-light italic">
              "We believe that food is medicine. By preserving the natural properties of seeds, we give you oil that heals rather than just cooks."
            </p>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-amber-200/40">
          <p>© 2024 Vidhi Lakdaghani. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
