
import React from 'react';

const features = [
  {
    title: "Heart Healthy",
    desc: "Rich in MUFA & PUFA that helps maintain healthy cholesterol levels and heart function.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    title: "Lab Certified Purity",
    desc: "Every batch is tested in NABL labs for iodine value, acidity, and zero chemical residues.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: "Natural Antioxidants",
    desc: "Retains Vitamin E and natural phenols that boost your daily immunity naturally.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  }
];

const Features: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif text-amber-950 mb-4">Science Backed. Tradition Driven.</h2>
          <p className="text-stone-500 font-medium italic">"Health is the real wealth. Don't compromise with cheap refined oils."</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-[2.5rem] bg-[#fffcf5] border-2 border-amber-50 hover:border-amber-200 hover:shadow-2xl transition-all group duration-500">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-all shadow-sm">
                {f.icon}
              </div>
              <h3 className="text-xl font-black text-amber-950 mb-3">{f.title}</h3>
              <p className="text-stone-600 leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
