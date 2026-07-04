import { useState, useEffect } from 'react';
import { MIZUNO_PRODUCTS, CATEGORIES } from './data';
import { Product, CartItem, Order } from './types';
import Navbar from './components/Navbar';
import ShoeCard from './components/ShoeCard';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import OrdersHistory from './components/OrdersHistory';
import AIConsultant from './components/AIConsultant';
import { Sparkles, Activity, Trophy, Target, Flame, TrendingUp, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'store' | 'ai' | 'cart' | 'orders'>('store');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Load Cart and Orders from local storage if available
  const [cart, setCart] = useState<CartItem[]>(() => {
    const localCart = localStorage.getItem('mizuno_cart');
    return localCart ? JSON.parse(localCart) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const localOrders = localStorage.getItem('mizuno_orders');
    return localOrders ? JSON.parse(localOrders) : [];
  });

  // Save Cart to local storage when changed
  useEffect(() => {
    localStorage.setItem('mizuno_cart', JSON.stringify(cart));
  }, [cart]);

  // Save Orders to local storage when changed
  useEffect(() => {
    localStorage.setItem('mizuno_orders', JSON.stringify(orders));
  }, [orders]);

  // Add Item to Cart
  const handleAddToCart = (product: Product, size: number, color: string, quantity: number) => {
    setCart((prevCart) => {
      // Check if item with exact same size and color already exists
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
      );

      if (existingIdx > -1) {
        const newCart = [...prevCart];
        newCart[existingIdx].quantity += quantity;
        return newCart;
      } else {
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity }];
      }
    });
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (product: Product, size: number, color: string, newQuantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === product.id &&
        item.selectedSize === size &&
        item.selectedColor === color
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Remove Item from Cart
  const handleRemoveCartItem = (product: Product, size: number, color: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === product.id &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );
  };

  // Place Order
  const handlePlaceOrder = (fullName: string, phone: string, address: string) => {
    const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const finalTotal = totalPrice > 2000000 ? totalPrice : totalPrice + 30000;

    const newOrder: Order = {
      id: Math.floor(100000 + Math.random() * 900000).toString(), // Random 6 digit order number
      fullName,
      phone,
      address,
      items: [...cart],
      totalPrice: finalTotal,
      createdAt: new Date().toLocaleString('uz-UZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Yangi',
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]); // Clear cart
  };

  // Map category icons to appropriate components
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4" />;
      case 'Activity':
        return <Activity className="w-4 h-4" />;
      case 'Flame':
        return <Flame className="w-4 h-4" />;
      case 'Trophy':
        return <Trophy className="w-4 h-4" />;
      case 'Target':
        return <Target className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  // Filter products by active category
  const filteredProducts = selectedCategory === 'all'
    ? MIZUNO_PRODUCTS
    : MIZUNO_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans text-slate-800">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cart={cart}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'store' && (
          <>
            {/* Detailed Product Sheet View */}
            {selectedProduct ? (
              <ProductDetails
                product={selectedProduct}
                onBack={() => setSelectedProduct(null)}
                onAddToCart={handleAddToCart}
              />
            ) : (
              // Store Front Catalog View
              <div id="store-catalog-view" className="animate-fade-in">
                {/* Hero Banner Section */}
                <div className="relative overflow-hidden bg-white border-b border-slate-100">
                  <div className="absolute inset-0 z-0 opacity-15">
                    <img
                      src="/src/assets/images/mizuno_hero_1782996314815.jpg"
                      alt="Mizuno Athletic Hero Banner"
                      className="w-full h-full object-cover filter blur-xs"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent z-10" />

                  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 z-20 flex flex-col items-center text-center">
                    <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full mb-6 animate-pulse">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                      <span className="text-xs font-mono font-black tracking-widest text-blue-600 uppercase">
                        YAPONIYADAN PROFESSIONAL SPORT TEXNOLOGIYALARI
                      </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-mizuno-navy tracking-tight leading-none mb-6 uppercase">
                      CHEKSIZ KUCH VA <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">TEZLIK</span>
                    </h1>

                    <p className="max-w-2xl text-sm sm:text-base md:text-lg text-slate-500 font-bold leading-relaxed mb-8">
                      Mizuno original poyabzallari bilan har bir qadamingizda yuqori natijaga erishing. 
                      Afsonaviy Mizuno Wave va Enerzy texnologiyalari endi to'liq kafolati bilan O'zbekistonda!
                    </p>

                    {/* Quick highlight badges */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl w-full pt-4 border-t border-slate-100">
                      <div className="flex items-center space-x-2.5 text-left bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <ShieldCheck className="w-5 h-5 text-blue-600" />
                        <div>
                          <span className="text-xs font-black text-mizuno-navy block">100% Kafolat</span>
                          <span className="text-[10px] text-slate-400 font-bold">Faqat original mahsulotlar</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5 text-left bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                        <div>
                          <span className="text-xs font-black text-mizuno-navy block">AI Maslahat</span>
                          <span className="text-[10px] text-slate-400 font-bold">Model tanlash yordamchisi</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5 text-left bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Trophy className="w-5 h-5 text-amber-500" />
                        <div>
                          <span className="text-xs font-black text-mizuno-navy block">Yaponiya Sifati</span>
                          <span className="text-[10px] text-slate-400 font-bold">Uzoq muddatli chidamlilik</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2.5 text-left bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Flame className="w-5 h-5 text-rose-500" />
                        <div>
                          <span className="text-xs font-black text-mizuno-navy block">Bepul Yetkazish</span>
                          <span className="text-[10px] text-slate-400 font-bold">2M so'mdan baland buyurtmaga</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Categories & Product Grid Container */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                  {/* Category filter buttons */}
                  <div className="flex flex-wrap gap-2.5 justify-center mb-10">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-sm font-black tracking-wider uppercase transition-all border cursor-pointer ${
                          selectedCategory === cat.id
                            ? 'bg-blue-600 border-blue-500 text-white shadow-sm font-black'
                            : 'bg-white border-slate-100 text-slate-500 hover:text-slate-800 hover:border-slate-200'
                        }`}
                      >
                        {getCategoryIcon(cat.icon)}
                        <span>{cat.name}</span>
                      </button>
                    ))}
                  </div>

                  {/* Grid of Shoe Cards */}
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                      {filteredProducts.map((prod) => (
                        <ShoeCard
                          key={prod.id}
                          product={prod}
                          onClick={setSelectedProduct}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-white border border-slate-100 rounded-2xl p-8 max-w-md mx-auto shadow-xs">
                      <p className="text-slate-500 font-bold">Kechirasiz, ushbu sport turida hozirda mahsulotlar mavjud emas.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* AI Chat Consultant View */}
        {activeTab === 'ai' && <AIConsultant />}

        {/* Shopping Cart View */}
        {activeTab === 'cart' && (
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Orders Tracking History View */}
        {activeTab === 'orders' && (
          <OrdersHistory
            orders={orders}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 text-slate-400 text-center py-8 text-xs sm:text-sm font-bold mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-mizuno-navy font-black">© {new Date().getFullYear()} MIZUNO original sport do'koni. Barcha huquqlar himoyalangan.</p>
          <p className="text-slate-400 text-[10px] font-mono mt-1 uppercase tracking-[0.2em] font-extrabold">
            Yaponiya krossovkalari texnologiyasi • O'zbekiston distribyutori
          </p>
        </div>
      </footer>
    </div>
  );
}
