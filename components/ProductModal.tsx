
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-10">
      <div 
        className="absolute inset-0 bg-orange-100/10 backdrop-blur-2xl animate-fade-in"
        onClick={onClose}
      />
      
      <div className="relative bg-white/80 backdrop-blur-3xl border border-white rounded-[48px] w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-[0_32px_128px_-16px_rgba(249,115,22,0.15)] animate-fade-in">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 bg-white shadow-xl hover:bg-orange-600 hover:text-white p-3 rounded-2xl text-slate-400 transition-all duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <div className="w-full md:w-1/2 p-6 md:p-10 flex items-center justify-center">
          <div className="w-full h-full rounded-[40px] overflow-hidden shadow-2xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-16 overflow-y-auto">
          <div className="mb-10">
            <span className="text-orange-600 font-black text-xs tracking-[0.3em] uppercase mb-4 block">
              {product.category}
            </span>
            <h2 className="text-4xl font-black text-slate-900 mb-4 leading-tight">{product.name}</h2>
            <div className="flex items-center space-x-4 bg-orange-50/50 w-fit px-4 py-2 rounded-full border border-orange-100/30">
               <div className="flex text-orange-500 font-bold">
                  <span>★ 4.9</span>
               </div>
               <span className="text-slate-400 text-sm font-medium">Verified Masterpiece</span>
            </div>
          </div>

          <div className="mb-10">
            <p className="text-5xl font-black text-orange-600 mb-2">
              ${product.price.toLocaleString()}
            </p>
            <p className="text-slate-400 text-sm font-semibold">Taxes and duties included</p>
          </div>

          <div className="space-y-6 mb-12">
            <div className="flex items-center space-x-3 bg-green-50 w-fit px-4 py-1.5 rounded-full border border-green-100">
               <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
               <span className="font-bold text-xs text-green-700 uppercase tracking-widest">
                 Ready to Ship
               </span>
            </div>
            <p className="text-slate-500 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <button 
               onClick={() => !isAdded && onAddToCart(product)}
               disabled={isAdded}
               className={`font-black py-5 rounded-[24px] transition-all shadow-xl uppercase tracking-widest text-sm active:scale-95 ${
                 isAdded 
                 ? 'bg-green-500 text-white cursor-default' 
                 : 'bg-orange-600 hover:bg-orange-700 text-white shadow-orange-100'
               }`}
             >
                {isAdded ? 'Added to bag' : 'Add to cart'}
             </button>
             <button className="bg-slate-900 hover:bg-black text-white font-black py-5 rounded-[24px] transition-all shadow-xl active:scale-95 uppercase tracking-widest text-sm">
                Buy now
             </button>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100/50 grid grid-cols-2 gap-6">
             <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3"></path></svg>
                </div>
                <span className="text-sm font-bold text-slate-700">Insured Delivery</span>
             </div>
             <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3"></path></svg>
                </div>
                <span className="text-sm font-bold text-slate-700">24M Warranty</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
