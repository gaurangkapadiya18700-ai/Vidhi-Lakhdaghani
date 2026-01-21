
import React, { useState } from 'react';

const faqs = [
  { q: "What is Wood Pressed (Lakdaghani) oil?", a: "It's an ancient technique where oil is extracted using a wooden crusher (Ghani) at very low speeds. This ensures the temperature never rises, preserving all essential vitamins, minerals, and natural flavors." },
  { q: "Is your oil 100% pure and unrefined?", a: "Yes! We do not use any chemicals, bleaching agents, or preservatives. What you get is the first-press, pure oil directly from the seeds." },
  { q: "Do you offer delivery in Surat?", a: "We offer free delivery within a 5km radius of our Bhatar and City Light stores for orders above ₹1000. For other areas, we have nominal delivery charges." },
  { q: "Why is Lakdaghani oil more expensive than factory oil?", a: "Refined oils are produced using high heat and chemicals to extract 100% of the oil, but they lose nutrients. Our process yields less oil but keeps it 100% healthy and natural. You are paying for purity and your family's health." }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-amber-950 mb-4">Frequently Asked Questions</h2>
          <p className="text-stone-500">Everything you need to know about switching to healthy oils.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-stone-100 rounded-2xl overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-amber-50 transition-colors"
              >
                <span className="text-lg font-bold text-amber-900">{faq.q}</span>
                <svg className={`w-6 h-6 transform transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="p-6 pt-0 text-stone-600 leading-relaxed border-t border-amber-50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-stone-500 mb-4">Still have questions?</p>
          <a href="https://wa.me/919876543210" className="inline-flex items-center gap-2 text-amber-600 font-bold hover:underline">
            Ask us on WhatsApp
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
