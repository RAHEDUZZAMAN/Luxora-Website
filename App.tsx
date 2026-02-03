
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

  // Added 'Microphone' to categories list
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
    // Prevent duplicates in this simple implementation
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
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-orange-600 selection:text-white">
      <Navbar 
        onCategorySelect={setFilter} 
        onSearchChange={handleSearch}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />
      
      <Hero />

      {/* Featured Categories Quick Selection */}
      <section id="categories" className="py-24 max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <p className="text-orange-600 font-black uppercase tracking-[0.4em] text-xs mb-4">Discover</p>
          <h2 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">Browse Categories</h2>
          <div className="w-12 h-1.5 bg-orange-500 mx-auto rounded-full" />
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 bg-white/30 backdrop-blur-xl p-4 rounded-[32px] border border-white max-w-fit mx-auto shadow-sm">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setFilter(cat);
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-10 py-4 rounded-[20px] font-black transition-all duration-500 text-sm uppercase tracking-widest ${
                filter === cat 
                ? 'bg-orange-600 text-white shadow-2xl shadow-orange-200 scale-105' 
                : 'bg-transparent text-slate-500 hover:text-orange-600 hover:bg-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section id="products" className="py-12 pb-32 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 space-y-4 md:space-y-0 text-center md:text-left">
           <div>
              <p className="text-orange-600 font-black uppercase tracking-[0.3em] text-xs mb-3">Our Selection</p>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">
                {searchQuery ? `Results for "${searchQuery}"` : (filter === 'All' ? 'Exclusive Pieces' : `${filter} Collection`)}
              </h2>
           </div>
           <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] py-2 px-6 bg-white/50 backdrop-blur-md rounded-full border border-white shadow-sm">
             Displaying {filteredProducts.length} masterpieces
           </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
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
          <div className="py-24 text-center bg-white/40 backdrop-blur-3xl rounded-[48px] border border-white shadow-2xl mx-auto max-w-4xl">
            <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-8 text-orange-500">
               <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4">No matching products</h3>
            <p className="text-slate-500 font-medium mb-10">Try adjusting your search or category filters to find what you're looking for.</p>
            <button 
              onClick={() => { setFilter('All'); setSearchQuery(''); }}
              className="bg-slate-900 text-white font-black px-12 py-4 rounded-full hover:bg-orange-600 transition-all shadow-xl uppercase tracking-widest text-sm"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* Modern High-Impact Banner */}
      <section className="relative mx-4 md:mx-auto max-w-7xl mb-32 group">
        <div className="absolute inset-0 bg-orange-600 rounded-[64px] blur-3xl opacity-20 transition-opacity duration-500 group-hover:opacity-30"></div>
        <div className="relative bg-orange-600 py-20 px-10 md:px-20 rounded-[64px] overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full blur-2xl -ml-20 -mb-20"></div>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-10">
              <div className="text-white max-w-xl">
                 <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6 inline-block">Flash Offer</span>
                 <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight text-white">UNLEASH THE LUXURY WITHIN.</h2>
                 <p className="text-xl text-orange-100 font-medium">Join our elite membership to access private auctions and seasonal 50% discount codes.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-orange-600 font-black px-12 py-5 rounded-[24px] shadow-2xl hover:scale-110 transition-all uppercase tracking-widest active:scale-95">
                  Claim offer
                </button>
              </div>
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