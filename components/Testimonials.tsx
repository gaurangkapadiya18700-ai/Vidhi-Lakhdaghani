
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    { name: "Anil Sharma", loc: "City Light", text: "I've been using their wood pressed coconut oil for 2 years now. The difference in taste and health is noticeable. They are definitely the best in Surat." },
    { name: "Priya Mehta", loc: "Bhatar", text: "Purest oils I have ever found. The store is clean and the owner is very knowledgeable. Must visit once if you care about your health." },
    { name: "Suresh Jain", loc: "Vesu", text: "Excellent quality Sesame oil. It's rare to find such authentic Lakdaghani shops these days. Prices are reasonable for the quality they provide." }
  ];

  return (
    <section className="py-24 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-amber-950 mb-4">What Our Regulars Say</h2>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-amber-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            ))}
          </div>
          <p className="text-stone-600 max-w-xl mx-auto italic font-medium">Join 5000+ satisfied customers who have switched to a healthier lifestyle with us.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] border border-amber-100 shadow-sm hover:shadow-lg transition-all">
              <p className="text-stone-700 leading-relaxed mb-6">"{r.text}"</p>
              <div className="flex items-center gap-4 border-t border-amber-50 pt-6">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center font-bold text-amber-800">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-bold text-amber-950">{r.name}</p>
                  <p className="text-xs text-amber-600 font-bold uppercase tracking-wider">{r.loc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
