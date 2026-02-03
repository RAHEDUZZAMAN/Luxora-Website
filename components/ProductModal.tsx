
import React from 'react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  isAdded: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isAdded, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-10">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-white border border-white rounded-t-[32px] md:rounded-[48px] w-full max-w-5xl h-[95vh] md:h-auto md:max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in slide-in-from-bottom md:zoom-in duration-500 mt-auto md:mt-0">
        {/* Close Button Mobile Header */}
        <div className="md:hidden flex justify-center py-3 border-b border-slate-50">
           <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
        </div>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-10 bg-white/80 backdrop-blur-md shadow-lg hover:bg-orange-600 hover:text-white p-2.5 md:p-3 rounded-xl md:rounded-2xl text-slate-400 transition-all duration-300"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="w-full md:w-1/2 p-4 md:p-10 flex items-center justify-center bg-slate-50/50">
          <div className="w-full aspect-square md:h-full rounded-[24px] md:rounded-[40px] overflow-hidden shadow-xl md:shadow-2xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 p-6 md:p-16 overflow-y-auto flex flex-col bg-white">
          <div className="mb-6 md:mb-10">
            <span className="text-orange-600 font-black text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2 md:mb-4 block">
              {product.category}
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-2 md:mb-4 leading-tight">{product.name}</h2>
            <div className="flex items-center space-x-3 md:space-x-4 bg-orange-50/50 w-fit px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-orange-100/30">
               <span className="text-orange-500 font-bold text-xs md:text-sm">★ 4.9</span>
               <span className="text-slate-400 text-[10px] md:text-sm font-medium uppercase tracking-widest">Masterpiece</span>
            </div>
          </div>

          <div className="mb-6 md:mb-10">
            <p className="text-3xl md:text-5xl font-black text-orange-600 mb-1 md:mb-2">
              ${product.price.toLocaleString()}
            </p>
            <p className="text-slate-400 text-[10px] md:text-sm font-semibold uppercase tracking-widest">Inclusive of all taxes</p>
          </div>

          <div className="space-y-4 md:space-y-6 mb-8 md:mb-12">
            <div className="flex items-center space-x-3 bg-green-50 w-fit px-3 md:px-4 py-1 md:py-1.5 rounded-full border border-green-100">
               <span className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500 animate-pulse" />
               <span className="font-bold text-[8px] md:text-xs text-green-700 uppercase tracking-[0.1em]">Ready for delivery</span>
            </div>
            <p className="text-slate-500 leading-relaxed text-sm md:text-lg">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-auto">
             <button 
               onClick={() => !isAdded && onAddToCart(product)}
               disabled={isAdded}
               className={`font-black py-4 md:py-5 rounded-xl md:rounded-[24px] transition-all shadow-xl uppercase tracking-widest text-[10px] md:text-sm active:scale-95 ${
                 isAdded 
                 ? 'bg-green-500 text-white cursor-default' 
                 : 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-100'
               }`}
             >
                {isAdded ? 'Added to bag' : 'Add to cart'}
             </button>
             <button className="bg-slate-900 hover:bg-black text-white font-black py-4 md:py-5 rounded-xl md:rounded-[24px] transition-all shadow-xl active:scale-95 uppercase tracking-widest text-[10px] md:text-sm">
                Buy now
             </button>
          </div>

          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-slate-100 grid grid-cols-2 gap-4 md:gap-6">
             <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3"></path></svg>
                </div>
                <span className="text-[10px] md:text-sm font-bold text-slate-700">Insured Ship</span>
             </div>
             <div className="flex items-center space-x-3 md:space-x-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-50 rounded-xl md:rounded-2xl flex items-center justify-center text-orange-600 shrink-0">
                  <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3"></path></svg>
                </div>
                <span className="text-[10px] md:text-sm font-bold text-slate-700">Life Warranty</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
