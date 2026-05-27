import { useState, Dispatch, SetStateAction, FormEvent } from 'react';
import { Product, Category, CartItem } from '../types';
import { ShoppingBag, Search, Eye, Filter, Sparkles, X, Plus, Minus, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StorefrontViewProps {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  setCart: Dispatch<SetStateAction<CartItem[]>>;
  onAddLog: (method: 'GET' | 'POST' | 'PUT' | 'DELETE', endpoint: string, status: number, payload?: any, response?: any) => void;
  onNewOrderComplete: (customerName: string, customerEmail: string, address: { street: string, city: string, country: string, zip: string }) => void;
}

export default function StorefrontView({ 
  products, 
  categories, 
  cart, 
  setCart, 
  onAddLog,
  onNewOrderComplete
}: StorefrontViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Checkout address states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United States');
  const [zip, setZip] = useState('');

  // Filtering
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Add Item
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updated = [...prev, { product, quantity: 1 }];
      }
      onAddLog('POST', `/store/carts/items`, 201, { product_id: product.id, quantity: 1 }, { cart: updated });
      return updated;
    });
  };

  // Update quantity
  const handleUpdateCartQuantity = (productId: string, diff: number) => {
    setCart(prev => {
      const updated = prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + diff;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      }).filter(item => item.quantity > 0);
      
      onAddLog('PUT', `/store/carts/items/${productId}`, 200, { quantity_delta: diff }, { cart: updated });
      return updated;
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => {
      const updated = prev.filter(item => item.product.id !== productId);
      onAddLog('DELETE', `/store/carts/items/${productId}`, 204, null, { deleted: true, remaining: updated.length });
      return updated;
    });
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Simulate Medusa v2 orders flow
    const orderPayload = {
      cart_items: cart.map(i => ({ product_id: i.product.id, quantity: i.quantity, price: i.product.price })),
      email,
      shipping_address: { name, street, city, country, zip }
    };

    onNewOrderComplete(name, email, { street, city, country, zip });

    onAddLog('POST', '/store/carts/checkout', 201, orderPayload, {
      id: `ord_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      status: 'pending',
      amount: cartTotal,
      currency: 'USD'
    });

    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    // Reset inputs
    setEmail('');
    setName('');
    setStreet('');
    setCity('');
    setZip('');
  };

  const handleOpenProductDetails = (product: Product) => {
    setSelectedProduct(product);
    onAddLog('GET', `/store/products/${product.id}`, 200, null, product);
  };

  return (
    <div className="flex-1 space-y-8 pb-32">
      {/* Premium Hero Banner */}
      <div className="relative overflow-hidden bg-neutral-950 text-white rounded-xl p-8 md:p-12 border border-neutral-900">
        <div className="relative z-10 max-w-xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 text-neutral-300 border border-neutral-800 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3 w-3" /> Core Storefront API Integration
          </div>
          <h1 className="text-3xl md:text-5xl font-black font-sans tracking-tight leading-tight">
            High-Performance Headless Commerce
          </h1>
          <p className="text-sm md:text-base text-neutral-400">
            A premium front-end experience interacting seamlessly with Medusa's standard store endpoints. Test standard product lists, catalog filters, and live checkout pipelines.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 space-y-6 shrink-0">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-neutral-800"
              id="product-search"
            />
          </div>

          {/* Categories Pill/List */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-neutral-800 font-bold text-xs uppercase tracking-wider">
              <Filter className="h-3.5 w-3.5" /> Filter Categories
            </div>
            <div className="flex flex-wrap lg:flex-col gap-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-3 py-1.5 text-left rounded-lg text-sm transition-all cursor-pointer ${
                  selectedCategory === null 
                    ? 'bg-neutral-950 text-white font-semibold' 
                    : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                }`}
                id="cat-filter-all"
              >
                All Products
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3 py-1.5 text-left rounded-lg text-sm transition-all cursor-pointer ${
                    selectedCategory === cat.name 
                      ? 'bg-neutral-950 text-white font-semibold' 
                      : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                  }`}
                  id={`cat-filter-${cat.handle}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Active Cart Quickview */}
          <div className="p-4 bg-white rounded-lg border border-neutral-200 sticky top-4">
            <div className="flex items-center justify-between font-bold text-neutral-900 text-xs uppercase tracking-wider mb-3">
              <span className="flex items-center gap-1.5"><ShoppingBag className="h-4 w-4 text-black" /> Cart Summary</span>
              <span className="bg-neutral-950 text-white px-2 py-0.5 rounded text-[10px] font-bold">{totalItemsCount}</span>
            </div>
            {cart.length === 0 ? (
              <p className="text-xs text-neutral-500 leading-relaxed">Your shopping cart is currently empty. Add products below to compile order details.</p>
            ) : (
              <div className="space-y-4">
                <div className="text-neutral-800 space-y-1.5">
                  {cart.map(i => (
                    <div key={i.product.id} className="text-xs flex justify-between gap-2">
                      <span className="text-neutral-600 line-clamp-1">{i.product.title} <span className="text-neutral-400 font-mono">x{i.quantity}</span></span>
                      <span className="font-semibold text-neutral-900">${(i.product.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-neutral-200 pt-2 flex items-center justify-between text-xs font-bold text-neutral-900">
                  <span>Cart Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(true);
                    onAddLog('GET', '/store/carts', 200, null, { items: cart, total: cartTotal });
                  }}
                  className="w-full py-2 bg-neutral-950 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-neutral-900 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  id="open-cart-aside"
                >
                  Checkout Panel <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center bg-white border border-neutral-200 rounded-xl shadow-sm">
              <ShoppingBag className="h-10 w-10 text-neutral-300 mb-2 stroke-1" />
              <h3 className="font-bold text-neutral-800 text-base">No products match search criteria</h3>
              <p className="text-neutral-500 text-xs mt-1">Try resetting the custom filters or search entries above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
                  id={`product-card-${product.id}`}
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[4/3] bg-neutral-100 overflow-hidden shrink-0">
                    <img 
                      src={product.thumbnail} 
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleOpenProductDetails(product)}
                        className="p-2 bg-white/95 text-neutral-900 rounded-full hover:bg-white hover:scale-105 transition-all text-xs font-semibold cursor-pointer shadow"
                        title="Overview details"
                        id={`view-detail-${product.id}`}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                    {product.inventory_quantity === 0 && (
                      <span className="absolute top-2 left-2 bg-rose-500 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded-full shadow">Out of Stock</span>
                    )}
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider font-mono">{product.category}</span>
                        {product.inventory_quantity > 0 && product.inventory_quantity <= 15 && (
                          <span className="text-[10px] text-neutral-600 font-semibold bg-neutral-100 px-1.5 py-0.2 rounded border border-neutral-200">{product.inventory_quantity} left</span>
                        )}
                      </div>
                      <h3 className="font-bold text-neutral-900 hover:text-neutral-700 transition-colors tracking-tight text-sm line-clamp-1">{product.title}</h3>
                      <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">{product.subtitle}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                      <span className="font-bold text-neutral-950 font-sans text-sm">${product.price.toFixed(2)}</span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={product.inventory_quantity === 0}
                        className="px-3 py-1.5 bg-neutral-950 text-white hover:bg-neutral-800 disabled:opacity-50 text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer select-none transition-colors"
                        id={`btn-add-cart-${product.id}`}
                      >
                        <Plus className="h-3 w-3" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cart Aside Slide-Drawer Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setIsCartOpen(false)}></div>
            <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col h-full border-l border-neutral-100">
              {/* Header */}
              <div className="p-4 border-b border-neutral-200 flex items-center justify-between bg-black text-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-neutral-300" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">Your Shopping Cart</span>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 text-neutral-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                  id="close-cart-drawer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center h-full text-neutral-400 space-y-2">
                    <ShoppingBag className="h-10 w-10 stroke-1 text-neutral-300" />
                    <p className="text-sm font-semibold">Empty Selection</p>
                    <p className="text-xs">Browse the Medusa inventory and include items before checkout.</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-3 pb-4 border-b border-neutral-100">
                      <img 
                        src={item.product.thumbnail} 
                        alt={item.product.title} 
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 object-cover rounded-lg bg-neutral-100 shrink-0 border border-neutral-200"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-neutral-800 line-clamp-1 leading-tight">{item.product.title}</h4>
                            <button 
                              onClick={() => handleRemoveFromCart(item.product.id)}
                              className="text-neutral-400 hover:text-rose-600 transition-colors"
                              title="Delete Item"
                              id={`delete-cart-item-${item.product.id}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] text-neutral-500 line-clamp-1">{item.product.subtitle}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-neutral-200 rounded">
                            <button 
                              onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                              className="p-1 px-2 hover:bg-neutral-50 text-neutral-500 transition-colors"
                              id={`decrease-qty-${item.product.id}`}
                            >
                              <Minus className="h-2.5 w-2.5" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-neutral-700 font-mono">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                              className="p-1 px-2 hover:bg-neutral-50 text-neutral-500 transition-colors"
                              id={`increase-qty-${item.product.id}`}
                            >
                              <Plus className="h-2.5 w-2.5" />
                            </button>
                          </div>
                          <span className="text-xs font-extrabold text-neutral-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-4 border-t border-neutral-100 bg-neutral-50 space-y-4">
                  <div className="space-y-1.5 text-neutral-600 text-xs">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-neutral-800">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Estimated Shipping</span>
                      <span className="text-emerald-600 font-semibold">FREE (Simulated)</span>
                    </div>
                    <div className="flex justify-between font-bold text-sm text-neutral-900 pt-2 border-t border-neutral-200/60">
                      <span>Estimated Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full py-2.5 bg-neutral-950 text-white font-bold uppercase text-xs tracking-wider rounded-lg hover:bg-neutral-900 shadow-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    id="trigger-checkout"
                  >
                    Proceed to Simulated Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs" id="product-detail-modal">
            <div className="max-w-2xl w-full bg-white rounded-xl overflow-hidden shadow-2xl relative border border-neutral-200 flex flex-col md:flex-row max-h-[90vh]">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 z-10 p-1 bg-white/90 hover:bg-white text-neutral-700 rounded-full shadow border border-neutral-200 transition-all cursor-pointer"
                id="close-product-detail-modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-full bg-neutral-100 relative shrink-0">
                <img 
                  src={selectedProduct.thumbnail} 
                  alt={selectedProduct.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider font-mono">{selectedProduct.category}</span>
                    <h2 className="text-xl md:text-2xl font-black text-neutral-900 tracking-tight mt-1">{selectedProduct.title}</h2>
                    <p className="text-xs font-semibold text-neutral-500 mt-1">{selectedProduct.subtitle}</p>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed font-sans mt-2">{selectedProduct.description}</p>

                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-neutral-100 text-xs">
                    <div>
                      <span className="text-neutral-550 block font-medium">Inventory Stock</span>
                      <span className="font-extrabold text-neutral-850 mt-0.5 block font-mono">{selectedProduct.inventory_quantity} units</span>
                    </div>
                    <div>
                      <span className="text-neutral-550 block font-medium">Medusa SKU Handle</span>
                      <span className="font-extrabold text-neutral-850 mt-0.5 block font-mono select-all text-[11px]">{selectedProduct.handle}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-100 flex items-center justify-between gap-4 mt-6">
                  <div>
                    <span className="text-[10px] text-neutral-400 block uppercase font-bold">Standard Price</span>
                    <span className="font-black text-lg text-neutral-950 font-sans">${selectedProduct.price.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    disabled={selectedProduct.inventory_quantity === 0}
                    className="px-6 py-2 bg-neutral-950 text-white font-bold hover:bg-neutral-800 disabled:opacity-50 text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-colors"
                    id={`modal-add-to-cart-${selectedProduct.id}`}
                  >
                    Add strictly to cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Simulated Checkout Drawer Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="checkout-modal">
            <div className="max-w-lg w-full bg-white rounded-xl shadow-2xl overflow-hidden relative border border-neutral-200">
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="absolute top-3 right-3 p-1 bg-white hover:bg-neutral-100 rounded-full border border-neutral-200 text-neutral-700 cursor-pointer"
                id="close-checkout-modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-6 bg-black text-white">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-white" />
                  <span className="font-bold text-sm tracking-wider uppercase">Secure Medusa Sandbox Checkout</span>
                </div>
              </div>

              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. buyer@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                    id="checkout-email"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Dev"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                    id="checkout-name"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 120 Coding Ln"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                    id="checkout-street"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">City</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. San Francisco"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                      id="checkout-city"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">ZIP Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 94103"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                      id="checkout-zip"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-neutral-400 uppercase font-black block">Total Amount</span>
                    <span className="font-extrabold text-base text-neutral-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-neutral-950 text-white font-bold hover:bg-neutral-800 text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-colors flex items-center gap-1.5"
                    id="submit-order-btn"
                  >
                    Submit Checkout <ShieldCheck className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
