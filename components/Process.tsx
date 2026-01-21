
import React from 'react';

const steps = [
  {
    title: "Handpicked Seeds",
    desc: "We only source A-grade seeds from local farmers, ensuring zero moisture and maximum nutrient content.",
    img: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Traditional Wood Press",
    desc: "Seeds are crushed in a 'Lakda Ghani' at less than 15 RPM, keeping the oil naturally cool.",
    img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Natural Sedimentation",
    desc: "We don't use filter machines. We let the oil sit for 48 hours so impurities settle naturally.",
    img: "https://images.unsplash.com/photo-1620706122100-31f132a722ed?auto=format&fit=crop&q=80&w=400"
  }
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white border-y border-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-amber-950 mb-4">How We Extract Purity</h2>
          <p className="text-stone-500 max-w-2xl mx-auto font-medium">Unlike factories, we don't 'manufacture' oil. We extract it the way nature intended.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative group cursor-default">
              <div className="mb-6 rounded-[2rem] overflow-hidden aspect-video shadow-lg ring-1 ring-amber-100 group-hover:shadow-2xl transition-all duration-500">
                <img src={step.img} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-amber-600 text-white rounded-full flex items-center justify-center font-serif text-2xl font-bold border-4 border-white shadow-lg">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-3">{step.title}</h3>
              <p className="text-stone-600 leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button 
            onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-amber-600 font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all"
          >
            Watch the Video Demonstration Above
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Process;
