
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-24 pb-20 md:pt-40 md:pb-32 bg-[#fffcf5] overflow-hidden">
      {/* Promo Bar */}
      <div className="absolute top-20 left-0 w-full bg-amber-600 text-white text-center py-2 text-sm font-bold tracking-wide z-20 shadow-md">
        ✨ PROMISE: We'll pay you ₹10,000 if our oil is found to have any chemical adulteration! ✨
      </div>

      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-amber-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border-2 border-green-100 shadow-sm text-green-700 rounded-full text-xs font-black uppercase tracking-widest">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.25.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" /></svg>
              FSSAI CERTIFIED & 100% PURITY GUARANTEED
            </div>
            <h1 className="text-5xl md:text-7xl font-serif text-amber-950 leading-tight">
              Best Oil Shop in <span className="text-amber-600 underline decoration-amber-200 underline-offset-8">Bhatar & City Light</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-lg mx-auto md:mx-0 font-medium leading-relaxed">
              Don't gamble with your heart health. Get wood-pressed oils extracted right in front of your eyes. 
              <span className="block mt-4 text-2xl font-black text-amber-950">Visit us once, and you'll never buy factory oil again!</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href="#locations" 
                className="px-10 py-5 bg-amber-600 text-white rounded-2xl font-black text-xl hover:bg-amber-700 transition-all shadow-[0_20px_50px_rgba(184,134,11,0.4)] hover:-translate-y-1 flex items-center justify-center gap-3 uppercase tracking-tighter"
              >
                Find Nearest Store
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </a>
              <a 
                href="https://wa.me/919876543210" 
                className="px-10 py-5 bg-white text-green-700 border-2 border-green-100 rounded-2xl font-black text-xl hover:bg-green-50 transition-all flex items-center justify-center gap-2 uppercase tracking-tighter"
              >
                Get Today's Price List
              </a>
            </div>
            
            <div className="pt-8 flex flex-col md:flex-row items-center gap-6 justify-center md:justify-start">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white shadow-md" alt="User" />
                ))}
                <div className="w-10 h-10 rounded-full bg-amber-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-amber-800">5k+</div>
              </div>
              <p className="text-sm font-bold text-stone-500 tracking-tight">
                <span className="text-amber-900 font-black">4.9/5 Rating</span> from 5,000+ Surat Families
              </p>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-4 bg-amber-400/20 rounded-[70px] blur-2xl group-hover:bg-amber-400/30 transition-all"></div>
            <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800" 
                alt="Wood Pressed Oil Extraction" 
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-950/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10 p-6 bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-white">
                <p className="text-amber-900 font-black text-center text-lg leading-tight">Live Extraction Gallery Open Today!</p>
                <p className="text-stone-500 text-xs text-center mt-1 uppercase font-bold tracking-widest">Freshness You Can Witness</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
