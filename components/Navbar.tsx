
import React, { useState } from 'react';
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
  // Added 'Microphone' to the categories list
  const categories = ['Perfume', 'Watch', 'Headphones', 'Microphone'];

  const scrollToProducts = () => {
    const section = document.getElementById('products');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavAction = (cat: string) => {
    onCategorySelect(cat);
    scrollToProducts();
    setIsOpen(false);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-2xl border-b border-orange-100/50 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <span 
              onClick={() => {
                window.scrollTo({top: 0, behavior: 'smooth'});
                onCategorySelect('All');
              }}
              className="text-2xl font-black bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent tracking-tight cursor-pointer"
            >
              LUXORA
            </span>
          </div>
          
          {/* Desktop Links & Search */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors">Home</a>
            
            <button 
              onClick={() => handleNavAction('All')}
              className="text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors"
            >
              All Products
            </button>
            
            {/* Category Dropdown */}
            <div className="relative group">
              <button className="flex items-center text-slate-600 hover:text-orange-600 font-bold text-[10px] uppercase tracking-[0.2em] transition-colors h-20 outline-none">
                Category
                <svg className="ml-1 w-3 h-3 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <div className="absolute top-[80%] -left-4 w-48 bg-white/95 backdrop-blur-2xl border border-orange-100/50 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-3 translate-y-2 group-hover:translate-y-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleNavAction(cat)}
                    className="w-full text-left px-6 py-3 text-xs font-bold text-slate-600 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative group flex items-center bg-slate-100/50 hover:bg-white rounded-full border border-transparent hover:border-orange-100 px-4 py-2 transition-all w-64 shadow-inner">
              <svg className="w-4 h-4 text-slate-400 group-hover:text-orange-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <input 
                type="text" 
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search luxury..." 
                className="bg-transparent border-none outline-none text-xs font-medium text-slate-600 placeholder:text-slate-400 w-full"
              />
            </div>
          </div>

          {/* Cart Icon & Mini-Cart */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button 
                onMouseEnter={() => setCartOpen(true)}
                onClick={() => setCartOpen(!cartOpen)}
                className="p-2.5 text-slate-500 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all relative group shadow-sm bg-white/40"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] bg-orange-600 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-white shadow-lg animate-in zoom-in">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Mini-Cart Dropdown */}
              {cartOpen && (
                <div 
                  onMouseLeave={() => setCartOpen(false)}
                  className="absolute top-full right-0 mt-2 w-80 bg-white/95 backdrop-blur-2xl border border-orange-100 rounded-[32px] shadow-2xl p-6 animate-in slide-in-from-top-2 duration-300 z-[100]"
                >
                  <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">My Bag ({cartItems.length})</h3>
                  <div className="max-h-64 overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
                    {cartItems.length === 0 ? (
                      <p className="text-slate-400 text-xs text-center py-6 font-bold">Your bag is empty.</p>
                    ) : (
                      cartItems.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4">
                          <img src={item.image} className="w-14 h-14 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-black text-slate-800 truncate">{item.name}</h4>
                            <p className="text-[10px] text-orange-600 font-bold">${item.price}</p>
                          </div>
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="text-slate-300 hover:text-red-500 transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2"></path></svg>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                  {cartItems.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                        <span className="text-xs font-bold text-slate-500">Subtotal</span>
                        <span className="text-lg font-black text-slate-900">${cartTotal.toLocaleString()}</span>
                      </div>
                      <button className="w-full bg-orange-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-orange-700 transition-all uppercase tracking-widest text-[10px]">
                        Checkout now
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-orange-600 p-2 bg-white/40 rounded-xl">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isOpen ? <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" /> : <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;