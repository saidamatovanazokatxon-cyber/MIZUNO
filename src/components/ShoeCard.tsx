import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ShoeCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export function formatUZS(price: number): string {
  return price.toLocaleString('uz-UZ') + " UZS";
}

export default function ShoeCard({ product, onClick }: ShoeCardProps): React.JSX.Element {
  // Category label mapping in Uzbek
  const categoryLabels: Record<string, string> = {
    running: 'Yugurish',
    volleyball: 'Voleybol',
    football: 'Futbol (Butsa)',
    tennis: 'Tennis / Kort'
  };

  const categoryColors: Record<string, string> = {
    running: 'bg-blue-50 text-blue-600 border-blue-100',
    volleyball: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    football: 'bg-amber-50 text-amber-700 border-amber-100',
    tennis: 'bg-rose-50 text-rose-600 border-rose-100'
  };

  return (
    <div 
      id={`shoe-card-${product.id}`}
      className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-100 transition-all duration-300 group flex flex-col h-full"
    >
      {/* Product Image Section */}
      <div className={`relative aspect-[4/3] w-full ${product.id === 'mizuno-wave-enforce-tour' ? 'bg-red-500' : 'bg-slate-50'} overflow-hidden cursor-pointer`} onClick={() => onClick(product)}>
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${product.id === 'mizuno-wave-enforce-tour' ? 'mix-blend-multiply' : ''}`}
          referrerPolicy="no-referrer"
        />
        
        {/* Category Badge */}
        <span className={`absolute top-4 left-4 text-[11px] font-black tracking-wider uppercase px-3 py-1 rounded-full border ${categoryColors[product.category]}`}>
          {categoryLabels[product.category]}
        </span>

        {/* Instock Badge */}
        {product.inStock ? (
          <span className="absolute top-4 right-4 text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-0.5 rounded-md">
            Mavjud
          </span>
        ) : (
          <span className="absolute top-4 right-4 text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200 px-2.5 py-0.5 rounded-md">
            Tugagan
          </span>
        )}
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Stars Rating */}
        <div className="flex items-center space-x-1.5 mb-2.5">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
              />
            ))}
          </div>
          <span className="text-xs text-slate-500 font-semibold">{product.rating} ({product.reviewsCount})</span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onClick(product)}
          className="text-base sm:text-lg font-black text-mizuno-navy group-hover:text-blue-600 transition-colors cursor-pointer mb-2 line-clamp-1"
        >
          {product.name}
        </h3>

        {/* Description Snippet */}
        <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>

        {/* Tech Features Summary */}
        <div className="space-y-1 mb-5 bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">
          {product.features.slice(0, 2).map((feat, idx) => (
            <div key={idx} className="flex items-start text-xs text-slate-500 font-medium">
              <span className="text-blue-600 mr-1.5">•</span>
              <span className="line-clamp-1">{feat.split(' - ')[0]}</span>
            </div>
          ))}
        </div>

        {/* Bottom Section - Price and Action */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Narxi</span>
            <span className="text-lg font-black text-mizuno-navy">{formatUZS(product.price)}</span>
          </div>

          <button
            onClick={() => onClick(product)}
            className="bg-slate-50 hover:bg-mizuno-navy hover:text-white p-2.5 rounded-xl transition-all duration-300 group-hover:translate-x-1 border border-slate-100 hover:border-mizuno-navy flex items-center justify-center cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
