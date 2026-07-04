import { Clock, ShieldCheck, Calendar, User, Phone, MapPin } from 'lucide-react';
import { Order } from '../types';
import { formatUZS } from './ShoeCard';

interface OrdersHistoryProps {
  orders: Order[];
  setActiveTab: (tab: 'store' | 'ai' | 'cart' | 'orders') => void;
}

export default function OrdersHistory({ orders, setActiveTab }: OrdersHistoryProps) {
  if (orders.length === 0) {
    return (
      <div id="orders-empty-view" className="max-w-md mx-auto text-center py-20 px-4">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-xs flex flex-col items-center">
          <div className="bg-blue-50 p-4 rounded-2xl mb-5 border border-blue-100">
            <Clock className="w-10 h-10 text-blue-600 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <h2 className="text-xl font-black text-mizuno-navy mb-2">Buyurtmalar tarixi bo'sh</h2>
          <p className="text-sm text-slate-500 mb-6">
            Siz hali biror marta buyurtma bermadingiz. Harid qilgan mahsulotlaringiz shu yerda ro'yxatga olinadi.
          </p>
          <button
            onClick={() => setActiveTab('store')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm text-sm cursor-pointer"
          >
            Katalogni ko'rish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="orders-history-container" className="max-w-4xl mx-auto px-4 py-8 animate-fade-in text-slate-800">
      <h1 className="text-2xl sm:text-3xl font-black text-mizuno-navy tracking-tight mb-8 font-mono">BUYURTMALAR TARIXI</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs flex flex-col"
          >
            {/* Header section of the order */}
            <div className="bg-slate-50 p-5 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 font-bold block uppercase tracking-wider font-mono">Buyurtma raqami</span>
                <span className="text-sm font-black text-mizuno-navy font-mono bg-white px-3 py-1 rounded-lg border border-slate-200 mt-1 inline-block">
                  #{order.id}
                </span>
              </div>

              {/* Order Date */}
              <div className="flex items-center space-x-2 text-slate-500">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-xs sm:text-sm font-bold">{order.createdAt}</span>
              </div>

              {/* Status Badge */}
              <div>
                <span className={`text-xs font-black px-3 py-1 rounded-full border flex items-center space-x-1.5 w-fit ${
                  order.status === 'Yangi'
                    ? 'bg-blue-50 text-blue-600 border-blue-100'
                    : order.status === 'Yetkazilmoqda'
                    ? 'bg-amber-50 text-amber-700 border-amber-100'
                    : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    order.status === 'Yangi' ? 'bg-blue-500' : order.status === 'Yetkazilmoqda' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} />
                  <span>{order.status}</span>
                </span>
              </div>
            </div>

            {/* Middle part - ordered items */}
            <div className="p-5 sm:p-6 border-b border-slate-100 space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4">
                  <div className={`w-14 h-14 rounded-lg overflow-hidden ${item.product.id === 'mizuno-wave-enforce-tour' ? 'bg-red-500' : 'bg-slate-50'} border border-slate-100 shrink-0`}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className={`w-full h-full object-cover ${item.product.id === 'mizuno-wave-enforce-tour' ? 'mix-blend-multiply' : ''}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm font-black text-mizuno-navy line-clamp-1">{item.product.name}</h4>
                    <div className="text-xs text-slate-500 font-bold mt-0.5">
                      O'lcham: {item.selectedSize} | Rang: {item.selectedColor} | Miqdor: {item.quantity}
                    </div>
                  </div>
                  <div className="text-sm font-black text-mizuno-navy shrink-0">
                    {formatUZS(item.product.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Section - customer & delivery details and total price */}
            <div className="p-5 sm:p-6 bg-slate-50/50 flex flex-col md:flex-row justify-between gap-6">
              {/* Delivery info */}
              <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 flex-grow max-w-lg">
                <div className="flex items-center space-x-2 text-slate-700 font-bold">
                  <User className="w-4 h-4 text-blue-600 animate-pulse shrink-0" />
                  <span>Qabul qiluvchi: <strong className="text-mizuno-navy font-black">{order.fullName}</strong></span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>Telefon: <strong className="text-slate-800 font-bold font-mono">{order.phone}</strong></span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span>Manzil: <strong className="text-slate-800 font-bold">{order.address}</strong></span>
                </div>
              </div>

              {/* Total Billing */}
              <div className="flex flex-col justify-end md:items-end md:text-right shrink-0">
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider font-mono">To'langan Jami</span>
                <span className="text-lg sm:text-xl font-black text-blue-600 mt-1">
                  {formatUZS(order.totalPrice)}
                </span>
                <span className="text-[10px] text-emerald-600 font-bold mt-1.5 flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Kuryer yetkazganda to'lash orqali himoyalangan</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
