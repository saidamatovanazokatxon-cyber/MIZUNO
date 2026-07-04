import { useState, FormEvent } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, CreditCard, User, MapPin, Phone, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { formatUZS } from './ShoeCard';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (product: any, size: number, color: string, q: number) => void;
  onRemoveItem: (product: any, size: number, color: string) => void;
  onPlaceOrder: (fullName: string, phone: string, address: string) => void;
  setActiveTab: (tab: 'store' | 'ai' | 'cart' | 'orders') => void;
}

export default function Cart({ cart, onUpdateQuantity, onRemoveItem, onPlaceOrder, setActiveTab }: CartProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal > 2000000 ? 0 : 30000; // Free delivery over 2M UZS, else 30k UZS
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      alert('Iltimos, barcha yetkazib berish ma\'lumotlarini to\'ldiring!');
      return;
    }
    setIsOrdering(true);
    // Simulate short loader
    setTimeout(() => {
      onPlaceOrder(fullName, phone, address);
      setIsOrdering(false);
      setFullName('');
      setPhone('');
      setAddress('');
      // Redirect to orders tab
      setActiveTab('orders');
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div id="cart-empty-view" className="max-w-md mx-auto text-center py-20 px-4">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-xs flex flex-col items-center">
          <div className="bg-blue-50 p-4 rounded-2xl mb-5 border border-blue-100">
            <ShoppingBag className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-xl font-black text-mizuno-navy mb-2">Sizning savatingiz bo'sh</h2>
          <p className="text-sm text-slate-500 mb-6">
            Mizuno brendining eng zo'r sport oyoq kiyimlarini katalogimizdan ko'rib chiqing va tanlang.
          </p>
          <button
            onClick={() => setActiveTab('store')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm cursor-pointer"
          >
            Harid qilishni boshlash
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="cart-checkout-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-slate-800">
      <h1 className="text-2xl sm:text-3xl font-black text-mizuno-navy tracking-tight mb-8 font-mono">XARID SAVATI</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Cart Items List */}
        <div className="lg:col-span-7 space-y-4">
          {cart.map((item, idx) => (
            <div
              key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
              className="flex flex-col sm:flex-row items-center bg-white border border-slate-100 p-4 rounded-2xl space-y-4 sm:space-y-0 sm:space-x-5 shadow-xs hover:shadow-md transition-all duration-300"
            >
              {/* Shoe Image */}
              <div className={`w-24 h-24 rounded-xl overflow-hidden ${item.product.id === 'mizuno-wave-enforce-tour' ? 'bg-red-500' : 'bg-slate-50'} border border-slate-100 shrink-0`}>
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className={`w-full h-full object-cover ${item.product.id === 'mizuno-wave-enforce-tour' ? 'mix-blend-multiply' : ''}`}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Shoe Details */}
              <div className="flex-grow text-center sm:text-left">
                <h3 className="font-black text-mizuno-navy text-base leading-snug">{item.product.name}</h3>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-1.5 text-xs font-semibold">
                  <span className="bg-slate-50 text-slate-600 px-2.5 py-1 rounded border border-slate-100">
                    O'lcham: <strong className="text-blue-600">{item.selectedSize}</strong>
                  </span>
                  <span className="bg-slate-50 text-slate-600 px-2.5 py-1 rounded border border-slate-100">
                    Rang: <strong className="text-blue-600">{item.selectedColor}</strong>
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-500 mt-2">
                  {formatUZS(item.product.price)} x {item.quantity}
                </div>
              </div>

              {/* Counter / Actions */}
              <div className="flex items-center space-x-4 shrink-0">
                <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 p-1.5 rounded-xl">
                  <button
                    onClick={() => onUpdateQuantity(item.product, item.selectedSize, item.selectedColor, Math.max(1, item.quantity - 1))}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold flex items-center justify-center hover:bg-slate-200 active:scale-95 shadow-xs cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-bold text-slate-800 text-xs w-5 text-center">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.product, item.selectedSize, item.selectedColor, item.quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold flex items-center justify-center hover:bg-slate-200 active:scale-95 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => onRemoveItem(item.product, item.selectedSize, item.selectedColor)}
                  className="p-2.5 bg-red-50 hover:bg-red-100 border border-red-100 hover:border-red-200 text-red-500 rounded-xl transition-all active:scale-95 cursor-pointer"
                  title="Savatdan o'chirish"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Checkout & Bill */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs sticky top-28 space-y-6">
            <h2 className="text-lg font-black text-mizuno-navy uppercase tracking-wider font-mono">BUYURTMA TAFSILOTLARI</h2>

            {/* Price lines */}
            <div className="space-y-3.5 text-sm border-b border-slate-100 pb-5">
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Mahsulotlar jami:</span>
                <span className="text-slate-800 font-black">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-medium">
                <span>Yetkazib berish:</span>
                {deliveryFee === 0 ? (
                  <span className="text-emerald-600 font-black">Tekin (Aksiya)</span>
                ) : (
                  <span className="text-slate-800 font-black">{formatUZS(deliveryFee)}</span>
                )}
              </div>
              {deliveryFee > 0 && (
                <p className="text-[10px] text-slate-400 text-right font-medium">
                  * 2 000 000 so'mdan ko'p haridga bepul yetkazib beramiz!
                </p>
              )}
            </div>

            {/* Total Price */}
            <div className="flex justify-between items-center text-base border-b border-slate-100 pb-5">
              <span className="font-bold text-slate-600">Jami to'lov:</span>
              <span className="text-xl sm:text-2xl font-black text-blue-600">{formatUZS(total)}</span>
            </div>

            {/* Delivery Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider font-mono">ETKAZIB BERISH MA'LUMOTLARI</h3>

              {/* Name */}
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Ism va familiyangiz"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 py-3 pl-11 pr-4 rounded-xl text-sm placeholder-slate-400 text-slate-800 outline-none transition-all"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="tel"
                  placeholder="Telefon raqamingiz (+998 ...)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 py-3 pl-11 pr-4 rounded-xl text-sm placeholder-slate-400 text-slate-800 outline-none transition-all"
                />
              </div>

              {/* Address */}
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <textarea
                  placeholder="To'liq yetkazish manzili (Shahar, tuman, ko'cha, uy)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 py-3 pl-11 pr-4 rounded-xl text-sm placeholder-slate-400 text-slate-800 outline-none transition-all resize-none"
                />
              </div>

              {/* Place Order button */}
              <button
                type="submit"
                disabled={isOrdering}
                className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md ${
                  isOrdering
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-[0.99] cursor-pointer'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>{isOrdering ? 'Buyurtma rasmiylashtirilmoqda...' : 'Buyurtma berish (Naqd yoki Karta)'}</span>
                {!isOrdering && <ArrowRight className="w-4 h-4 ml-1" />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
