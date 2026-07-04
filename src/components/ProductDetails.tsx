import { useState } from 'react';
import { ArrowLeft, Star, ShoppingBag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { formatUZS } from './ShoeCard';

interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: number, color: string, quantity: number) => void;
}

export default function ProductDetails({ product, onBack, onAddToCart }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleAdd = () => {
    if (selectedSize === null) {
      alert('Iltimos, oyoq kiyimi o\'lchamini tanlang!');
      return;
    }
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setSuccessMsg('Mahsulot savatga muvaffaqiyatli qo\'shildi!');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <div id="product-details-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in text-slate-800">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-500 hover:text-mizuno-navy mb-6 group transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform text-slate-400 group-hover:text-mizuno-navy" />
        <span className="text-sm font-bold">Katalogga qaytish</span>
      </button>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs">
        {/* Left Side: Product Image */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${product.id === 'mizuno-wave-enforce-tour' ? 'bg-red-500' : 'bg-slate-50'} border border-slate-100`}>
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover ${product.id === 'mizuno-wave-enforce-tour' ? 'mix-blend-multiply' : ''}`}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Quick Technical Guarantee badges */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center text-center">
              <ShieldCheck className="w-5 h-5 text-blue-600 mb-1" />
              <span className="text-[10px] font-extrabold text-mizuno-navy">100% Original</span>
              <span className="text-[9px] text-slate-400">Mizuno Brand</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center text-center">
              <Truck className="w-5 h-5 text-emerald-600 mb-1" />
              <span className="text-[10px] font-extrabold text-mizuno-navy">Tez yetkazish</span>
              <span className="text-[9px] text-slate-400">O'zbekiston bo'ylab</span>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center text-center">
              <RefreshCw className="w-5 h-5 text-indigo-600 mb-1" />
              <span className="text-[10px] font-extrabold text-mizuno-navy">Oson almashtirish</span>
              <span className="text-[9px] text-slate-400">3 kun ichida</span>
            </div>
          </div>
        </div>

        {/* Right Side: Product Configuration */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Category / Rating */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-black tracking-wider text-blue-600 uppercase bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full">
                {product.category === 'running' ? 'Yugurish' : product.category === 'volleyball' ? 'Voleybol' : product.category === 'football' ? 'Futbol' : 'Tennis'}
              </span>
              <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-sm font-black text-slate-800">{product.rating}</span>
                <span className="text-xs text-slate-400">({product.reviewsCount} baholash)</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-black text-mizuno-navy tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <span className="text-xs text-slate-400 font-bold block uppercase tracking-wider font-mono">Do'kon narxi</span>
              <span className="text-2xl sm:text-3xl font-black text-blue-600">{formatUZS(product.price)}</span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">MAHSULOT HAQIDA</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Tech Features list */}
            <div className="mb-6 bg-slate-50 border border-slate-100 p-4.5 rounded-xl">
              <h3 className="text-xs font-black text-mizuno-navy uppercase tracking-wider mb-2 font-mono">Brend Texnologiyalari (Mizuno Tech)</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-600">
                    <span className="text-blue-600 mr-2 font-black">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Color Selector */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">RANG TANLASH</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                      selectedColor === color
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">O'LCHAM (EU SIZE)</h3>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 rounded-xl text-sm font-black transition-all border cursor-pointer ${
                      selectedSize === size
                        ? 'bg-blue-600 border-blue-500 text-white shadow-sm font-black'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100 hover:border-slate-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">MIQDOR</h3>
              <div className="flex items-center space-x-3 bg-slate-50 border border-slate-100 w-32 p-1.5 rounded-xl justify-between">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold flex items-center justify-center hover:bg-slate-200 active:scale-95 cursor-pointer shadow-xs"
                >
                  -
                </button>
                <span className="font-bold text-slate-800 text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-800 font-bold flex items-center justify-center hover:bg-slate-200 active:scale-95 cursor-pointer shadow-xs"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Button & Messages */}
          <div className="pt-4 border-t border-slate-100 mt-6">
            {successMsg && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs sm:text-sm p-3.5 rounded-xl mb-4 text-center font-bold animate-pulse">
                {successMsg}
              </div>
            )}

            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              className={`w-full py-4 rounded-xl font-black text-sm tracking-widest uppercase flex items-center justify-center space-x-3 transition-all ${
                product.inStock
                  ? 'bg-mizuno-navy hover:bg-blue-900 text-white shadow-md active:scale-[0.99] cursor-pointer'
                  : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{product.inStock ? 'Savatga Qo\'shish' : 'Sotuvda Mavjud Emas'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
