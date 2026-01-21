
import React from 'react';

const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-amber-950 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Why Vidhi Lakdaghani?</h2>
          <p className="text-amber-200/60 uppercase tracking-widest text-sm font-bold">The Honest Truth About Oil</p>
        </div>
        
        <div className="bg-white/5 backdrop-blur-lg rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-6 md:p-8 text-lg font-bold">Feature</th>
                <th className="p-6 md:p-8 text-lg font-bold text-amber-400">Our Wood Pressed Oil</th>
                <th className="p-6 md:p-8 text-lg font-bold text-stone-400">Market Refined Oil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                ["Extraction Method", "Cold/Wood Pressed (Under 30°C)", "Expeller/Chemical (Over 200°C)"],
                ["Nutrients", "100% Intact Vitamins & Omega-3", "Destroyed by high heat"],
                ["Chemicals", "Zero Additives, Hexane Free", "Contains Hexane, Soda & Bleach"],
                ["Color & Aroma", "Natural, Nutty, Deep Color", "Transparent, Odorless (Processed)"],
                ["Health Impact", "Supports Heart & Immunity", "Linked to Obesity & Inflammation"]
              ].map(([feature, ours, market], idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="p-6 md:p-8 font-medium text-amber-100">{feature}</td>
                  <td className="p-6 md:p-8 text-amber-400 font-bold flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    {ours}
                  </td>
                  <td className="p-6 md:p-8 text-stone-400 italic">{market}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 text-center">
          <p className="text-amber-200/40 text-sm mb-6">Choose health over cheap pricing. Your family deserves pure oil.</p>
          <a href="#locations" className="inline-block px-8 py-4 bg-amber-500 text-amber-950 font-black rounded-xl hover:bg-amber-400 transition-all uppercase tracking-tighter">
            Switch to Purity Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
