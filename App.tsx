
import React, { useState, useMemo } from 'react';
import { ShoppingCart, Send, MapPin, Clock, Phone, Info, ChevronRight, Plus, Minus, X } from 'lucide-react';
import { RESTAURANTS, SNACKS, WHATSAPP_NUMBER } from './constants';
import { Restaurant, MenuItem, CartItem } from './types';

const COMMISSION_RATE = 0.15; // 15% commission

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Checkout Form State
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const cartTotalItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0), [cart]);
  const commissionAmount = useMemo(() => Math.round(cartSubtotal * COMMISSION_RATE), [cartSubtotal]);
  
  const cartTotalWithCommission = useMemo(() => {
    return cartSubtotal + commissionAmount;
  }, [cartSubtotal, commissionAmount]);

  const addToCart = (item: MenuItem, restaurant: Restaurant) => {
    if (cart.length > 0 && cart[0].restaurantName !== restaurant.name) {
      if (window.confirm(`You already have items from ${cart[0].restaurantName}. Clear cart to add from ${restaurant.name}?`)) {
        setCart([{ ...item, quantity: 1, restaurantName: restaurant.name }]);
      }
      return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, restaurantName: restaurant.name }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleCheckout = () => {
    if (!address || !phoneNumber) {
      alert("Please enter your address and phone number.");
      return;
    }

    const restaurantName = cart[0].restaurantName;
    const itemsList = cart.map(item => `${item.name} x${item.quantity} (₹${(item.price || 0) * item.quantity})`).join('\n');
    
    const message = `[FOODHOME ORDER]
Restaurant Name: ${restaurantName}
Items:
${itemsList}

Subtotal: ₹${cartSubtotal}
Service Fee (15%): ₹${commissionAmount}
Total Payable: ₹${cartTotalWithCommission} + Delivery
Full Address: ${address}
Phone Number: ${phoneNumber}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-xl text-white">
              <ShoppingCart size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">FoodHome</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              <ShoppingCart size={22} />
              {cartTotalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartTotalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 lg:py-20 bg-gradient-to-br from-orange-50 to-white overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-6 uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              Now Serving Bangarpet
            </div>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Your Favorite Local Food, <br/> 
              <span className="text-orange-600 underline decoration-orange-200 underline-offset-4">Delivered Simply.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Order from top Bangarpet restaurants. No complicated apps, just select your food and send on WhatsApp.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center">
              <a 
                href="#restaurants" 
                className="px-8 py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 flex items-center gap-2 group"
              >
                Browse Menus
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                COD (Cash on Delivery)
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-yellow-100 rounded-full blur-3xl opacity-30"></div>
      </section>

      {/* Features / How it works */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-orange-600 mb-4">
                <Info size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">1. Browse Menus</h3>
              <p className="text-gray-500 text-sm">Explore real menus from top local restaurants in Bangarpet listed below.</p>
            </div>
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-orange-600 mb-4">
                <Send size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">2. Message Us</h3>
              <p className="text-gray-500 text-sm">Add items to your tray and we'll generate the WhatsApp order format for you.</p>
            </div>
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-orange-600 mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">3. Relax & Eat</h3>
              <p className="text-gray-500 text-sm">Pay Cash on Delivery. Charges: ₹20 (0-2km) or ₹25 (2-4km).</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main id="restaurants" className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Popular Restaurants</h2>
            <p className="text-gray-500">Hand-picked favorites from Bangarpet</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESTAURANTS.map((res) => (
            <div key={res.id} className="group relative bg-white border border-gray-100 rounded-[2rem] overflow-hidden hover:shadow-xl hover:shadow-orange-50 transition-all">
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={res.image} 
                  alt={res.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {res.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-orange-600 transition-colors">{res.name}</h3>
                <div className="flex items-start gap-2 text-xs text-gray-500 mb-4">
                  <MapPin size={14} className="flex-shrink-0 mt-0.5 text-orange-500" />
                  <span className="line-clamp-2">{res.address}</span>
                </div>
                <div className="bg-orange-50 p-3 rounded-2xl mb-6">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-orange-600 mb-1">Recommended</p>
                  <p className="text-sm font-medium text-orange-900">{res.recommended}</p>
                </div>
                
                <div className="space-y-3">
                  {res.menu.map((item) => (
                    <div key={item.id} className="flex items-center justify-between group/item">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-700">{item.name}</span>
                        {item.price && <span className="text-xs text-orange-600 font-bold">₹{item.price}</span>}
                      </div>
                      <button 
                        onClick={() => addToCart(item, res)}
                        className="p-1.5 bg-gray-100 rounded-lg hover:bg-orange-600 hover:text-white transition-all text-gray-600"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Snacks Section */}
        <div className="mt-24 mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Snacks & Street Food</h2>
          <p className="text-gray-500">Quick, tasty local snacks delivered to you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SNACKS.map((snack) => (
            <div key={snack.id} className="bg-white p-6 border border-gray-100 rounded-3xl hover:border-orange-200 transition-colors shadow-sm">
              <h4 className="font-bold text-gray-900 mb-1">{snack.name}</h4>
              <p className="text-xs text-gray-500 mb-4 italic">{snack.recommended}</p>
              <div className="space-y-2">
                {snack.menu.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => addToCart(item, snack)}
                    className="w-full flex items-center justify-between text-left px-3 py-2 bg-gray-50 rounded-xl text-sm font-medium hover:bg-orange-50 transition-colors group"
                  >
                    <div className="flex flex-col">
                      <span>{item.name}</span>
                      {item.price && <span className="text-[10px] text-orange-600 font-bold">₹{item.price}</span>}
                    </div>
                    <Plus size={14} className="text-gray-400 group-hover:text-orange-500" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-12 border-b border-gray-800 pb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orange-600 p-2 rounded-xl text-white">
                  <ShoppingCart size={24} />
                </div>
                <h1 className="text-2xl font-bold">FoodHome</h1>
              </div>
              <p className="text-gray-400 max-w-sm mb-6">
                Your reliable local food delivery partner in Bangarpet. Bringing the flavors of your favorite neighborhood spots right to your door.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-300">
                  <Phone size={18} className="text-orange-500" />
                  <span>{WHATSAPP_NUMBER}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <Clock size={18} className="text-orange-500" />
                  <span>Orders till Cutoff Times</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold mb-6 text-orange-500 uppercase tracking-widest text-xs">Service</h4>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Delivery Zones</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Cash on Delivery</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6 text-orange-500 uppercase tracking-widest text-xs">Support</h4>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">WhatsApp Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Pricing Info</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Restaurant Partners</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
            <p>© 2024 FoodHome — Bangarpet Local Delivery</p>
            <p>Made with ❤️ for Bangarpet</p>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-xl font-bold flex items-center gap-2">
                Your Tray
                <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">{cartTotalItems}</span>
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart size={32} className="text-gray-300" />
                  </div>
                  <h4 className="text-lg font-bold mb-2">Tray is empty</h4>
                  <p className="text-gray-500 text-sm max-w-[200px]">Add items from local restaurants to start your order.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-orange-600 mb-1">Ordering From</p>
                    <p className="text-sm font-bold text-orange-900">{cart[0].restaurantName}</p>
                  </div>
                  
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl">
                        <div>
                          <p className="font-bold text-sm">{item.name}</p>
                          <p className="text-xs text-orange-600 font-bold">₹{item.price}</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                          <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-orange-600 transition-colors"><Minus size={14} /></button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-orange-600 transition-colors"><Plus size={14} /></button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-8 border-t border-gray-100 space-y-3">
                    <div className="flex justify-between items-center text-sm text-gray-500 px-1">
                      <span>Items Subtotal</span>
                      <span className="font-medium text-gray-900">₹{cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm px-1">
                      <span className="text-gray-500">Service Fee (15%)</span>
                      <span className="font-medium text-gray-900">₹{commissionAmount}</span>
                    </div>
                    
                    <div className="flex justify-between items-center bg-gray-900 text-white p-4 rounded-2xl shadow-inner mt-4">
                      <span className="text-sm font-medium opacity-70">Payable Total</span>
                      <span className="text-xl font-bold">₹{cartTotalWithCommission}</span>
                    </div>

                    <h4 className="font-bold text-gray-900 pt-6 border-t border-gray-100">Delivery Details</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Full Address</label>
                        <textarea 
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                          rows={3}
                          placeholder="e.g. No 12, Vivekanand Nagar, Bangarpet"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">Phone Number</label>
                        <input 
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                          type="tel"
                          placeholder="+91 9XXXXXXXXX"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                  <span>Delivery Fee (Extra)</span>
                  <span className="font-bold text-gray-900">₹20 - ₹25</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-orange-600 text-white font-bold rounded-2xl hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 flex items-center justify-center gap-3"
                >
                  <Send size={18} />
                  Order on WhatsApp
                </button>
                <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-widest font-bold">
                  Cash on Delivery Only
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sticky Mobile CTA */}
      {cartTotalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-3 bg-orange-600 text-white px-6 py-4 rounded-full shadow-2xl shadow-orange-300 font-bold whitespace-nowrap active:scale-95 transition-transform"
          >
            <div className="relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                {cartTotalItems}
              </span>
            </div>
            Pay ₹{cartTotalWithCommission} on Delivery
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
