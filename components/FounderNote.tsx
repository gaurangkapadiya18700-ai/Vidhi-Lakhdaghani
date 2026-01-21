
import React from 'react';

const FounderNote: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center border border-amber-100 shadow-inner">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-[2rem] overflow-hidden shadow-2xl shrink-0 rotate-3">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" alt="Owner" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 bg-amber-200 text-amber-900 text-xs font-black rounded-full uppercase tracking-widest">Founder's Promise</div>
            <h2 className="text-3xl md:text-4xl font-serif text-amber-950 italic">"I feed my children the same oil I sell to you."</h2>
            <p className="text-lg text-stone-600 leading-relaxed font-light">
              We started Vidhi Lakdaghani not as a business, but as a mission. In an era of adulteration, we wanted to bring back the purity our grandparents enjoyed. We don't use 'industrial filters'—we use time. We don't use 'chemical solvents'—we use wood. 
              <br/><br/>
              When you visit our store in Bhatar or City Light, you can see the extraction live. We have nothing to hide because we only sell 100% honesty.
            </p>
            <div className="pt-4 border-t border-amber-200 flex items-center gap-6">
              <div>
                <p className="text-xl font-serif font-bold text-amber-900">Nilesh Patel</p>
                <p className="text-sm text-amber-600 font-bold uppercase tracking-wider">Founder, Vidhi Lakdaghani</p>
              </div>
              <div className="h-12 w-px bg-amber-200 hidden md:block"></div>
              <div className="text-sm text-stone-500 italic max-w-xs font-medium">
                "Stop by for a free sample of our Peanut or Coconut oil anytime."
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderNote;
