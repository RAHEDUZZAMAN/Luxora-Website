
import React, { useState, useEffect } from 'react';

const images = [
  {
    url: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1920&auto=format&fit=crop",
    title: "Timeless Watch Collection",
    subtitle: "Precision engineering meets high-end luxury."
  },
  {
    url: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1920&auto=format&fit=crop",
    title: "Signature Perfume Scents",
    subtitle: "Premium fragrance for the modern individual."
  },
  {
    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1920&auto=format&fit=crop",
    title: "Elite Headphone Audio",
    subtitle: "Immersive sound that redefines your experience."
  },
  {
    url: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1920&auto=format&fit=crop",
    title: "Premium Accessories Collection",
    subtitle: "Best Quality Products at Best Price."
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[700px] overflow-hidden">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-110'
          }`}
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image.url})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-black/30" />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Content Overlay */}
          <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center justify-center text-center">
            <div className={`max-w-4xl transform transition-all duration-1000 delay-200 ${
              index === currentIndex ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
            }`}>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-[40px] shadow-2xl">
                <span className="inline-block px-6 py-2 rounded-full bg-orange-600 text-white text-xs font-black mb-6 tracking-[0.3em] uppercase">
                  Luxora Exclusive
                </span>
                <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight text-white drop-shadow-lg">
                  {image.title}
                </h1>
                <p className="text-lg md:text-2xl text-orange-50 mb-10 font-medium tracking-wide">
                  {image.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <a href="#products" className="w-full sm:w-auto bg-white text-orange-600 hover:bg-orange-600 hover:text-white px-12 py-5 rounded-full font-black text-lg transition-all shadow-xl hover:shadow-white/20 uppercase tracking-widest">
                    Explore Now
                  </a>
                  <button className="w-full sm:w-auto border-2 border-white/40 backdrop-blur-sm hover:bg-white/20 text-white px-12 py-5 rounded-full font-black text-lg transition-all uppercase tracking-widest">
                    Collections
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-500 rounded-full ${
              index === currentIndex ? 'bg-orange-500 w-10 h-2' : 'bg-white/30 w-2 h-2 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
