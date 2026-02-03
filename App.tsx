
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';
import { products } from './data';
import { Product } from './types';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cartItems, setCartItems] = useState<Product[]>([]);

  const categories = ['All', 'Perfume', 'Watch', 'Headphones', 'Microphone'];
  
  const filteredProducts = products.filter(product => {
    const matchesCategory = filter === 'All' || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  const handleAddToCart = (product: Product) => {
    if (!cartItems.find(item => item.id === product.id)) {
      setCartItems(prev => [...prev, product]);
    }
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 2) {
      scrollToProducts();
    }
  };

  const scrollToProducts = () => {
    const section = document.getElementById('products');
    if (section) {
      const navHeight = window.innerWidth < 768 ? 64 : 80;
      const target = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  };

  const handleExplore = () => {
    setFilter('All');
    setSearchQuery('');
    // Use a tiny timeout to ensure state update doesn't interfere with scroll target calculation
    setTimeout(scrollToProducts, 50);
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-orange-600 selection:text-white orange-gradient">
      <Navbar 
        onCategorySelect={setFilter} 
        onSearchChange={handleSearch}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />
      
      <Hero onExplore={handleExplore} />

      {/* Featured Categories */}
      <section id="categories" className="py-16 md:py-24 max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-orange-600 font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-3 md:mb-4">Discover</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">Browse Categories</h2>
          <div className="w-10 md:w-12 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 bg-white/40 backdrop-blur-xl p-3 md:p-4 rounded-3xl md:rounded-[32px] border border-white max-w-fit mx-auto shadow-sm">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                setTimeout(scrollToProducts, 10);
              }}
              className={`px-4 md:px-10 py-2.5 md:py-4 rounded-xl md:rounded-[20px] font-black transition-all duration-500 text-[10px] md:text-sm uppercase tracking-widest ${
                filter === cat 
                ? 'bg-orange-600 text-white shadow-xl shadow-orange-200 scale-105' 
                : 'bg-white/50 text-slate-500 hover:text-orange-600 hover:bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section id="products" className="py-8 md:py-12 pb-24 md:pb-32 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-16 space-y-6 md:space-y-0 text-center md:text-left">
           <div className="w-full">
              <p className="text-orange-600 font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-xs mb-2 md:mb-3">Our Selection</p>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {searchQuery ? `Search: "${searchQuery}"` : (filter === 'All' ? 'Exclusive Pieces' : `${filter} Collection`)}
              </h2>
           </div>
           <p className="whitespace-nowrap text-slate-400 font-bold uppercase tracking-widest text-[8px] md:text-[10px] py-1.5 md:py-2 px-4 md:px-6 bg-white/50 backdrop-blur-md rounded-full border border-white shadow-sm">
             {filteredProducts.length} masterpieces
           </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                isAdded={!!cartItems.find(item => item.id === product.id)}
                onView={handleOpenModal}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 md:py-24 text-center bg-white/40 backdrop-blur-3xl rounded-[32px] md:rounded-[48px] border border-white shadow-2xl mx-auto max-w-4xl px-4">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 md:mb-8 text-orange-500">
               <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">No results found</h3>
            <p className="text-slate-500 text-sm md:text-base font-medium mb-8 md:mb-10">Try a different category or broaden your search terms.</p>
            <button 
              onClick={() => { setFilter('All'); setSearchQuery(''); }}
              className="bg-slate-900 text-white font-black px-8 md:px-12 py-3.5 md:py-4 rounded-full hover:bg-orange-600 transition-all shadow-xl uppercase tracking-widest text-[10px] md:text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="relative mx-4 md:mx-auto max-w-7xl mb-24 md:mb-32 group px-0">
        <div className="absolute inset-0 bg-orange-600 rounded-[32px] md:rounded-[64px] blur-3xl opacity-10 transition-opacity duration-500"></div>
        <div className="relative bg-orange-600 py-12 md:py-20 px-6 md:px-20 rounded-[32px] md:rounded-[64px] overflow-hidden">
           <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 md:-mr-20 md:-mt-20"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8 md:gap-10">
              <div className="text-white max-w-xl">
                 <span className="bg-white/20 backdrop-blur-md px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 inline-block">Flash Offer</span>
                 <h2 className="text-3xl md:text-6xl font-black mb-4 md:mb-6 leading-tight">UNLEASH THE LUXURY.</h2>
                 <p className="text-base md:text-xl text-orange-100 font-medium">Join our elite membership to access private auctions and seasonal discounts.</p>
              </div>
              <button 
                onClick={handleExplore}
                className="w-full md:w-auto bg-white text-orange-600 font-black px-10 md:px-12 py-4 md:py-5 rounded-2xl md:rounded-[24px] shadow-2xl hover:scale-105 transition-all uppercase tracking-widest text-xs md:text-sm"
              >
                Claim Offer
              </button>
           </div>
        </div>
      </section>

      <Footer />

      <ProductModal 
        product={selectedProduct} 
        isAdded={!!cartItems.find(item => item.id === (selectedProduct?.id || 0))}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default App;
