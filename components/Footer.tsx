
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-orange-100/50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Col */}
          <div className="space-y-8">
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">LUXORA<span className="text-orange-500">.</span></h2>
            <p className="text-slate-500 leading-relaxed font-medium">
              We define modern luxury through precision, passion, and unparalleled service. Your destination for high-end statement accessories.
            </p>
            <div className="flex space-x-3">
              {['Facebook', 'Instagram', 'X'].map((social) => (
                <a key={social} href="#" className="w-12 h-12 rounded-2xl bg-white border border-orange-100 flex items-center justify-center text-slate-400 hover:text-orange-600 hover:border-orange-600 transition-all shadow-sm">
                  <span className="text-[10px] font-black uppercase">{social.slice(0, 2)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-900 mb-10">Quick Explore</h3>
            <ul className="space-y-5">
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Homepage</a></li>
              <li><a href="#products" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Trending Collection</a></li>
              <li><a href="#categories" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Product Categories</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Membership Rewards</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-900 mb-10">Concierge</h3>
            <ul className="space-y-5">
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Help Center</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Order Tracking</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Return Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-orange-600 font-bold transition-all text-sm">Shipping Details</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-900 mb-10">Elite Access</h3>
            <p className="text-slate-500 mb-8 font-medium text-sm">Join our newsletter to receive invitations to private product launches.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white border border-orange-100 rounded-2xl py-4 px-6 text-sm focus:ring-2 focus:ring-orange-500 transition-all outline-none shadow-sm"
              />
              <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-2xl text-sm font-black transition-all shadow-lg shadow-orange-100 uppercase tracking-widest">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-orange-100/50 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">
          <p>© 2025 Luxora Accessories Group.</p>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-orange-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-orange-600 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
