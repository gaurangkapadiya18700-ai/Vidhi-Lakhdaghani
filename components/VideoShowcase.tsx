
import React from 'react';

const VideoShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-stone-900 text-white overflow-hidden relative">
      {/* Decorative Golden Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-amber-500/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1 border border-amber-500/30 rounded-full text-amber-500 text-xs font-bold uppercase tracking-widest mb-6">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              Live from our Ghani
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              See the <span className="text-amber-500 italic">Liquid Gold</span> Being Extracted
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-8">
              We don't just talk about purity—we show it. Watch how our traditional wooden crusher slowly extracts oil without generating heat, preserving every single nutrient for your family.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "100% Traditional Wooden Ghani (Lakda)",
                "Slow Cold-Press (Below 30°C)",
                "Zero Solvent / Chemical Extraction",
                "Authentic Aroma & Rich Nutrients"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-medium text-stone-200">{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
              <p className="text-amber-200 font-bold mb-2">Visit us Live!</p>
              <p className="text-stone-400 text-sm">You can witness this process live every day at our City Light or Bhatar stores. We encourage you to bring your own bottles!</p>
            </div>
          </div>

          <div className="relative">
            {/* Cinematic Video Container */}
            <div className="relative rounded-[40px] overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.2)] border-4 border-white/10 group">
              <div className="aspect-[9/16] md:aspect-video w-full bg-stone-800 relative">
                {/* Using a high-quality relevant stock video placeholder */}
                <video 
                  className="w-full h-full object-cover opacity-80"
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-pouring-oil-into-a-glass-jar-42686-large.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Overlay Play Button UI (Purely Visual) */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                  <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                    <svg className="w-10 h-10 text-stone-900 ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
                    </svg>
                  </div>
                </div>

                {/* Video Info Badges */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                    <p className="text-[10px] uppercase font-bold text-amber-500 tracking-tighter">Current Step</p>
                    <p className="text-xs font-bold text-white">Cold Pressing Seeds</p>
                  </div>
                  <div className="bg-amber-500 text-stone-900 px-3 py-1 rounded-lg text-xs font-black">
                    LIVE VIEW
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Decorative Element */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
