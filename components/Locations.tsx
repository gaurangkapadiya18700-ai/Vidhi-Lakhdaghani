
import React from 'react';

const locations = [
  {
    name: "City Light Store",
    address: "Shop No. 12, Sunrise Plaza, Near City Light Circle, City Light, Surat.",
    phone: "+91 98765 43210",
    timing: "9:00 AM - 9:00 PM",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14881.332306714088!2d72.79374406325595!3d21.17890453396739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04df201389865%3A0xb33887c2b378037c!2sCity%20Light%20Town%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1715456789012!5m2!1sen!2sin"
  },
  {
    name: "Bhatar Store",
    address: "B-2, Golden Heritage, Opp. Petrol Pump, Bhatar Road, Surat.",
    phone: "+91 98765 43211",
    timing: "9:00 AM - 9:00 PM",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14882.204554620023!2d72.8122285121631!3d21.170258167389145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e0e56184851%3A0x868c68a356391494!2sBhatar%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1715456820034!5m2!1sen!2sin"
  }
];

const Locations: React.FC = () => {
  return (
    <section id="locations" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-amber-950 mb-4">Visit Our Stores</h2>
          <p className="text-stone-500">We are proudly serving customers in City Light and Bhatar.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {locations.map((loc, idx) => (
            <div key={idx} className="bg-white rounded-[40px] overflow-hidden shadow-xl border border-stone-100 flex flex-col">
              <div className="h-64 bg-stone-200">
                <iframe 
                  src={loc.mapSrc}
                  className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                  loading="lazy"
                  title={loc.name}
                ></iframe>
              </div>
              <div className="p-8 space-y-6 flex-grow">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-serif font-bold text-amber-900">{loc.name}</h3>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">Open Now</span>
                </div>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <p className="text-stone-600 text-sm leading-relaxed">{loc.address}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <p className="text-stone-600 text-sm font-medium">{loc.phone}</p>
                  </div>
                </div>
                <button className="w-full py-4 bg-amber-900 text-white rounded-2xl font-bold hover:bg-amber-950 transition-colors shadow-lg">
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
