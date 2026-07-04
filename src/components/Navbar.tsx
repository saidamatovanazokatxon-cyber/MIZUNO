import { ShoppingBag, Clock, Sparkles, Activity } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  activeTab: 'store' | 'ai' | 'cart' | 'orders';
  setActiveTab: (tab: 'store' | 'ai' | 'cart' | 'orders') => void;
  cart: CartItem[];
  selectedProduct: any;
  setSelectedProduct: (p: any) => void;
}

export default function Navbar({ activeTab, setActiveTab, cart, selectedProduct, setSelectedProduct }: NavbarProps) {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleTabClick = (tab: 'store' | 'ai' | 'cart' | 'orders') => {
    setActiveTab(tab);
    if (tab !== 'store') {
      setSelectedProduct(null); // Clear active product selection when navigating away
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 text-slate-800 shadow-xs shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand Name */}
          <div 
            onClick={() => { setActiveTab('store'); setSelectedProduct(null); }}
            className="flex items-center space-x-3 cursor-pointer select-none group"
          >
            <div className="bg-mizuno-navy p-2.5 rounded-xl shadow-md group-hover:scale-105 transition-all duration-300">
              <Activity className="w-5.5 h-5.5 text-white stroke-[2.5]" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-mizuno-navy">
                MIZUNO
              </span>
              <span className="text-[9px] tracking-[0.25em] font-extrabold text-blue-600 uppercase mt-0.5">
                PERFORMANCE
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="flex space-x-1 sm:space-x-3 items-center">
            <button
              onClick={() => handleTabClick('store')}
              className={`flex items-center space-x-1 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === 'store' && !selectedProduct
                  ? 'text-blue-600 border-b-2 border-blue-600 rounded-b-none pb-1.5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span>Katalog</span>
            </button>

            <button
              onClick={() => handleTabClick('ai')}
              className={`flex items-center space-x-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === 'ai'
                  ? 'text-blue-600 border-b-2 border-blue-600 rounded-b-none pb-1.5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-blue-500 animate-pulse shrink-0" />
              <span>AI Maslahatchi</span>
            </button>

            <button
              onClick={() => handleTabClick('orders')}
              className={`flex items-center space-x-1 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === 'orders'
                  ? 'text-blue-600 border-b-2 border-blue-600 rounded-b-none pb-1.5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>Buyurtmalar</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={() => handleTabClick('cart')}
              className={`relative flex items-center space-x-1 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === 'cart'
                  ? 'text-blue-600 border-b-2 border-blue-600 rounded-b-none pb-1.5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="hidden sm:inline">Savat</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-blue-600 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
