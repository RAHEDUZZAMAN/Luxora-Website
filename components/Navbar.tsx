
import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface NavbarProps {
  onCategorySelect: (category: string) => void;
  onSearchChange: (query: string) => void;
  cartItems: Product[];
  onRemoveItem: (id: number) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCategorySelect, onSearchChange, cartItems, onRemoveItem }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const categories = ['Perfume', 'Watch', 'Headphones', 'Microphone'];

  // Handle scroll effect for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  }, [isOpen]);

  const scrollToProducts = () => {
    const section = document.getElementById('products');
    if (section) {
      const navHeight = 80; // approximate navbar height
      const target = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  const handleNavAction = (cat: string) => {
    onCategorySelect(cat);
    setIsOpen(false);
    // Use a small delay to allow category state to update before scrolling if needed
    setTimeout(scrollToProducts, 100);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
        ? 'bg-white/90 backdrop-blur-2xl border-b border-orange-100/50 shadow-md py-0' 
        : 'bg-transparent py-2'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center shrink-0">
              <span 
                onClick={() => {
                  window.scrollTo({top: 0, behavior: 'smooth'});
                  onCategorySelect('All');
                }}
                className="text-xl md:text-2xl font-black bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent tracking-tight cursor-pointer"
              >
                LUXORA
              </span>
            </div>
            
            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => { window.scrollTo({top: 0, behavior: 'smooth'}); onCategorySelect('All'); }} className="text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors">Home</button>
              <button onClick={() => handleNavAction('All')} className="text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors">All Products</button>
              
              <div className="relative group">
                <button className="flex items-center text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors h-20 outline-none">
                  Category
                  <svg className="ml-1 w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </button>
                <div className="absolute top-[80%] -left-4 w-48 bg-white/95 backdrop-blur-2xl border border-orange-100/50 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-3 translate-y-2 group-hover:translate-y-0">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => handleNavAction(cat)} className="w-full text-left px-6 py-3 text-xs font-bold text-slate-600 hover:bg-orange-50 hover:text-orange-600 transition-colors">{cat}</button>
                  ))}
                </div>
              </div>

              <div className="relative group flex items-center bg-slate-100/50 hover:bg-white rounded-full border border-transparent hover:border-orange-100 px-4 py-2 transition-all w-48 lg:w-64 shadow-inner">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-orange-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                <input type="text" onChange={(e) => onSearchChange(e.target.value)} placeholder="Search..." className="bg-transparent border-none outline-none text-xs font-medium text-slate-600 placeholder:text-slate-400 w-full" />
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex items-center space-x-2 md:space-x-4">
              <div className="relative">
                <button 
                  onClick={() => setCartOpen(!cartOpen)}
                  className="p-2 md:p-2.5 text-slate-500 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all relative shadow-sm bg-white/40"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-orange-600 text-white text-[8px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-lg">
                      {cartItems.length}
                    </span>
                  )}
                </button>

                {/* Mini-Cart */}
                {cartOpen && (
                  <>
                    <div className="fixed inset-0 z-[-1]" onClick={() => setCartOpen(false)} />
                    <div className="absolute top-full right-0 mt-2 w-[280px] md:w-80 bg-white/95 backdrop-blur-2xl border border-orange-100 rounded-[24px] md:rounded-[32px] shadow-2xl p-4 md:p-6 animate-in slide-in-from-top-2 duration-300 z-[110]">
                      <h3 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Bag ({cartItems.length})</h3>
                      <div className="max-h-[300px] overflow-y-auto space-y-4 mb-6 pr-1 custom-scrollbar">
                        {cartItems.length === 0 ? (
                          <p className="text-slate-400 text-[10px] text-center py-6 font-bold">Your bag is empty.</p>
                        ) : (
                          cartItems.map((item) => (
                            <div key={item.id} className="flex items-center space-x-3 md:space-x-4">
                              <img src={item.image} className="w-10 h-10 md:w-14 md:h-14 rounded-xl object-cover" />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[10px] md:text-xs font-black text-slate-800 truncate">{item.name}</h4>
                                <p className="text-[9px] md:text-[10px] text-orange-600 font-bold">${item.price}</p>
                              </div>
                              <button onClick={() => onRemoveItem(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2"></path></svg>
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                      {cartItems.length > 0 && (
                        <div className="space-y-4">
                          <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                            <span className="text-[10px] font-bold text-slate-500">Subtotal</span>
                            <span className="text-sm md:text-lg font-black text-slate-900">${cartTotal.toLocaleString()}</span>
                          </div>
                          <button className="w-full bg-orange-600 text-white font-black py-3 md:py-4 rounded-xl md:rounded-2xl shadow-xl hover:bg-orange-700 transition-all uppercase tracking-widest text-[9px] md:text-[10px]">
                            Checkout
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
              
              <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="md:hidden p-2 text-slate-600 hover:bg-orange-50 rounded-xl transition-all active:scale-90"
                aria-label="Toggle Menu"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${isOpen ? 'visible' : 'invisible'}`}>
          {/* Overlay */}
          <div 
            className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
            onClick={() => setIsOpen(false)} 
          />
          
          {/* Content */}
          <div className={`absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 p-6 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex items-center justify-between mb-10 pt-2">
              <span className="text-2xl font-black bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">LUXORA</span>
              <button onClick={() => setIsOpen(false)} className="p-2 text-slate-400 active:scale-90 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div className="flex flex-col space-y-1 mb-8">
              <div className="relative flex items-center bg-slate-100 rounded-2xl px-4 py-3 mb-6">
                <svg className="w-5 h-5 text-slate-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                <input 
                  type="text" 
                  onChange={(e) => onSearchChange(e.target.value)} 
                  placeholder="Search products..." 
                  className="bg-transparent border-none outline-none text-sm font-medium text-slate-600 placeholder:text-slate-400 w-full" 
                />
              </div>

              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">Navigation</p>
              <button onClick={() => { setIsOpen(false); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="w-full text-left py-4 px-2 text-xl font-bold text-slate-800 active:bg-orange-50 rounded-xl transition-colors">Home</button>
              <button onClick={() => handleNavAction('All')} className="w-full text-left py-4 px-2 text-xl font-bold text-slate-800 active:bg-orange-50 rounded-xl transition-colors">All Products</button>
              
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6 mb-2 px-2">Categories</p>
              <div className="grid grid-cols-1 gap-1">
                {categories.map((cat) => (
                  <button 
                    key={cat} 
                    onClick={() => handleNavAction(cat)} 
                    className="flex items-center justify-between w-full py-4 px-2 text-slate-600 font-semibold active:bg-orange-50 rounded-xl transition-colors group"
                  >
                    <span className="text-lg">{cat}</span>
                    <svg className="w-5 h-5 text-orange-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl p-5 border border-orange-100">
                <p className="text-sm font-black text-orange-900 mb-2">Exclusive Offer</p>
                <p className="text-xs text-orange-700/80 mb-4 leading-relaxed">Join Luxora Club today and receive early access to limited edition drops.</p>
                <button className="w-full bg-orange-600 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-orange-200">
                  Join The Club
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer to prevent content jump due to fixed navbar */}
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default Navbar;
