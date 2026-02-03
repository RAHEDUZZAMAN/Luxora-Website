
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isAdded: boolean;
  onView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isAdded, onView, onAddToCart }) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdded) return;
    setJustAdded(true);
    onAddToCart(product);
    setTimeout(() => setJustAdded(false), 800);
  };

  return (
    <div className="group bg-white/40 backdrop-blur-md rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-100/50 transition-all duration-500 border border-white flex flex-col h-full">
      <div className="relative overflow-hidden aspect-[4/5] m-3 rounded-[24px] cursor-pointer" onClick={() => onView(product)}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/70 backdrop-blur-md text-orange-600 px-4 py-1.5 rounded-full text-[10px] font-black shadow-sm uppercase tracking-[0.15em] border border-white/50">
            {product.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-orange-600/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center p-6">
           <button 
             onClick={(e) => { e.stopPropagation(); onView(product); }}
             className="w-full bg-white text-orange-600 font-black py-3 rounded-2xl shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
           >
             Quick View
           </button>
        </div>
      </div>
      
      <div className="p-7 pt-2 flex flex-col flex-grow">
        <h3 className="text-xl font-extrabold text-slate-800 mb-1 line-clamp-1 group-hover:text-orange-600 transition-colors">{product.name}</h3>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Luxora Collection</p>
        
        <div className="flex items-center justify-between mt-auto bg-orange-50/50 p-4 rounded-2xl border border-orange-100/30">
          <span className="text-2xl font-black text-orange-600">
            ${product.price.toLocaleString()}
          </span>
          <button 
            onClick={handleAdd}
            disabled={isAdded}
            className={`p-2.5 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center ${
              isAdded || justAdded
              ? 'bg-green-500 text-white cursor-default' 
              : 'bg-orange-600 text-white hover:bg-orange-700 shadow-orange-200'
            }`}
          >
            {isAdded || justAdded ? (
              <svg className="w-5 h-5 animate-in zoom-in" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
