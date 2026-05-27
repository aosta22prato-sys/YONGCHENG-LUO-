import { useState, Dispatch, SetStateAction, FormEvent } from 'react';
import { Product, Category, Order } from '../types';
import { 
  Plus, Edit2, Trash2, Package, ShoppingCart, DollarSign, Layers, 
  Sparkles, Check, ChevronRight, RefreshCw, Layers2, FileSpreadsheet, X 
} from 'lucide-react';

interface AdminPortalViewProps {
  products: Product[];
  setProducts: Dispatch<SetStateAction<Product[]>>;
  categories: Category[];
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
  onAddLog: (method: 'GET' | 'POST' | 'PUT' | 'DELETE', endpoint: string, status: number, payload?: any, response?: any) => void;
}

export default function AdminPortalView({
  products,
  setProducts,
  categories,
  orders,
  setOrders,
  onAddLog
}: AdminPortalViewProps) {
  const [activeTab, setActiveTab] = useState<'metrics' | 'products' | 'orders'>('metrics');
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form States
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState('Apparel');
  const [newPrice, setNewPrice] = useState(29.99);
  const [newInventory, setNewInventory] = useState(50);
  const [newThumbnail, setNewThumbnail] = useState('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600');

  // AI Description Generator Simulation
  const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);

  // Helper metrics
  const totalSales = orders.reduce((acc, order) => {
    return order.status !== 'cancelled' ? acc + order.total : acc;
  }, 0);
  const activeOrdersCount = orders.filter(o => o.status === 'pending').length;
  const lowStockCount = products.filter(p => p.inventory_quantity <= 15).length;

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    const handle = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newProd: Product = {
      id: `prod_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      title: newTitle,
      subtitle: newSubtitle,
      description: newDescription || 'Standard Medusa catalog product.',
      handle,
      price: Number(newPrice),
      inventory_quantity: Number(newInventory),
      thumbnail: newThumbnail,
      category: newCategory,
      created_at: new Date().toISOString()
    };

    setProducts(prev => [newProd, ...prev]);
    setIsAddingProduct(false);

    onAddLog('POST', '/admin/products', 201, newProd, { success: true, count: products.length + 1 });

    // Reset Form
    setNewTitle('');
    setNewSubtitle('');
    setNewDescription('');
    setNewPrice(29.99);
    setNewInventory(50);
  };

  const handleEditProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updated = products.map(p => {
      if (p.id === editingProduct.id) {
        return {
          ...p,
          title: newTitle,
          subtitle: newSubtitle,
          description: newDescription,
          price: Number(newPrice),
          inventory_quantity: Number(newInventory),
          category: newCategory,
          thumbnail: newThumbnail
        };
      }
      return p;
    });

    setProducts(updated);
    setEditingProduct(null);

    onAddLog('PUT', `/admin/products/${editingProduct.id}`, 200, {
      title: newTitle,
      price: newPrice,
      inventory_quantity: newInventory,
    }, { product: updated.find(x => x.id === editingProduct.id) });

    // Reset
    setNewTitle('');
    setNewSubtitle('');
    setNewDescription('');
    setNewPrice(29.99);
    setNewInventory(50);
  };

  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    setNewTitle(p.title);
    setNewSubtitle(p.subtitle);
    setNewDescription(p.description);
    setNewPrice(p.price);
    setNewInventory(p.inventory_quantity);
    setNewCategory(p.category);
    setNewThumbnail(p.thumbnail);
    setIsAddingProduct(false);
  };

  const handleDeleteProduct = (productId: string) => {
    if (confirm("Are you sure you want to delete this product from the Medusa catalog?")) {
      setProducts(prev => prev.filter(p => p.id !== productId));
      onAddLog('DELETE', `/admin/products/${productId}`, 200, null, { deleted_id: productId });
    }
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: 'shipped' | 'fulfilled' | 'cancelled') => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: nextStatus };
      }
      return o;
    });
    setOrders(updated);
    onAddLog('POST', `/admin/orders/${orderId}/fulfillment`, 200, { fulfillment_status: nextStatus }, { order: updated.find(x => x.id === orderId) });
  };

  const triggerAIGenerator = () => {
    if (!newTitle) {
      alert("Please specify a Product Title first to seed target catalog attributes.");
      return;
    }
    setIsGeneratingDescription(true);
    setTimeout(() => {
      const presets = [
        `Introducing the premium ${newTitle}. Crafted from high-density, ethically sourced raw elements with absolute precision. Offers double-stitch support, adaptive thermo-regulation under extreme workspaces, and custom embroidery detailing matching classic Medusa lines.`,
        `Comfort meets utility in the updated ${newTitle}. Standard fit featuring water-resistant surface coatings, reinforced modular pocket spaces, and lightweight breathable structural liners ideal for modern e-commerce developer lifestyles.`,
        `The ${newTitle} reimagines daily wear accessories. Sleek minimalist geometry with robust canvas textures designed to survive premium travel use. Finished with custom chrome hardware tags.`
      ];
      const randomPreset = presets[Math.floor(Math.random() * presets.length)];
      setNewDescription(randomPreset);
      setIsGeneratingDescription(false);
      onAddLog('POST', '/admin/ai/generate-copy', 200, { title: newTitle }, { generated_text: randomPreset });
    }, 1200);
  };

  return (
    <div className="flex-1 space-y-6 pb-28">
      {/* Admin Panel Header & Tabs Navigator */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 pb-4">
        <div>
          <h2 className="text-xl font-bold text-neutral-900 tracking-tight font-sans">Medusa Backend Administration</h2>
          <p className="text-xs text-neutral-500">Configure core inventories, fulfillment statuses, and examine direct admin REST queries.</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-neutral-150 rounded-lg p-1 text-xs font-semibold scroll-mx-4">
          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'metrics' ? 'bg-white shadow-xs text-black font-extrabold' : 'text-neutral-600 hover:text-neutral-950'
            }`}
            id="admin-tab-metrics"
          >
            <Layers className="h-3.5 w-3.5" /> Dashboard
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'products' ? 'bg-white shadow-xs text-black font-extrabold' : 'text-neutral-600 hover:text-neutral-950'
            }`}
            id="admin-tab-products"
          >
            <Package className="h-3.5 w-3.5" /> Catalog
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer transition-all ${
              activeTab === 'orders' ? 'bg-white shadow-xs text-black font-extrabold' : 'text-neutral-600 hover:text-neutral-950'
            }`}
            id="admin-tab-orders"
          >
            <ShoppingCart className="h-3.5 w-3.5" /> Orders
            {activeOrdersCount > 0 && <span className="bg-black text-white rounded px-1.5 py-0.2 text-[10px] font-mono font-bold">{activeOrdersCount}</span>}
          </button>
        </div>
      </div>

      {/* DASHBOARD TAB CONTROLS */}
      {activeTab === 'metrics' && (
        <div className="space-y-6">
          {/* Bento Stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white border border-neutral-200/80 p-5 rounded-lg shadow-xs flex items-center gap-4">
              <div className="p-3 bg-neutral-100 text-neutral-800 rounded-lg">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Gross Sales</span>
                <span className="text-xl font-extrabold text-neutral-900 mt-0.5 font-sans block">${totalSales.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-white border border-neutral-200/80 p-5 rounded-lg shadow-xs flex items-center gap-4">
              <div className="p-3 bg-neutral-100 text-neutral-800 rounded-lg">
                <ShoppingCart className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Total Orders</span>
                <span className="text-xl font-extrabold text-neutral-900 mt-0.5 font-sans block">{orders.length} orders</span>
              </div>
            </div>

            <div className="bg-white border border-neutral-200/80 p-5 rounded-lg shadow-xs flex items-center gap-4">
              <div className="p-3 bg-neutral-100 text-neutral-800 rounded-lg">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">Low Stock Inventory</span>
                <span className="text-xl font-extrabold text-neutral-900 mt-0.5 font-sans block">{lowStockCount} items</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Summary Grid & Info Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-neutral-200/80 rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-neutral-850 text-sm flex items-center gap-1.5"><Layers2 className="h-4 w-4 text-neutral-500" /> Active Categories Overview</h3>
              <div className="divide-y divide-neutral-100 text-xs">
                {categories.map((cat, index) => {
                  const count = products.filter(p => p.category === cat.name).length;
                  return (
                    <div key={cat.id} className="py-2.5 flex items-center justify-between">
                      <span className="font-semibold text-neutral-800">{cat.name}</span>
                      <span className="font-mono px-2 py-0.5 bg-neutral-100 rounded text-neutral-600 font-bold">{count} Products</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-neutral-950 text-neutral-300 rounded-xl p-5 relative overflow-hidden flex flex-col justify-between border border-neutral-900">
              <div className="absolute -right-10 -bottom-10 opacity-5">
                <ShoppingCart className="h-44 w-44" />
              </div>
              <div className="space-y-2">
                <h3 className="font-black text-white text-base tracking-tight flex items-center gap-1.5">
                  <FileSpreadsheet className="h-5 w-5 text-neutral-400" /> Administrative Telemetry
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Medusa's modular admin exposes standard API triggers. For full programmatic orchestration, configure a live backend inside the <strong className="text-white font-medium">Link Your Live API</strong> router.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-900 flex justify-between items-center text-[11px] font-mono">
                <span className="text-neutral-500">Node REST Core V2: Loaded</span>
                <span className="text-neutral-400 flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-neutral-400 animate-pulse"></span> Offline Mode</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CATALOG MANAGEMENT TAB */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-neutral-900 text-base">Store Catalog</h3>
            <button
              onClick={() => {
                setIsAddingProduct(true);
                setEditingProduct(null);
                setNewTitle('');
                setNewSubtitle('');
                setNewDescription('');
                setNewPrice(29.99);
                setNewInventory(50);
              }}
              className="px-3.5 py-1.5 bg-black hover:bg-neutral-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
              id="admin-add-product"
            >
              <Plus className="h-3.5 w-3.5" /> Add Product
            </button>
          </div>

          {/* Catalog Operations Overlay Form */}
          {(isAddingProduct || editingProduct) && (
            <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200/80 relative transition-all animate-none">
              <button 
                onClick={() => {
                  setIsAddingProduct(false);
                  setEditingProduct(null);
                }}
                className="absolute top-4 right-4 p-1 hover:bg-neutral-200 rounded-lg text-neutral-600 cursor-pointer"
                id="close-prod-form"
              >
                <X className="h-4 w-4" />
              </button>
              
              <h4 className="font-extrabold text-neutral-800 text-sm mb-4">
                {editingProduct ? `Edit Medusa Product: ${editingProduct.title}` : 'Bootstrapping New Medusa Catalog Item'}
              </h4>

              <form onSubmit={editingProduct ? handleEditProduct : handleCreateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Product Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Classic Cap"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                      id="form-title"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Subtitle</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vintage low-profile adjustable"
                      value={newSubtitle}
                      onChange={(e) => setNewSubtitle(e.target.value)}
                      className="w-full px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                      id="form-subtitle"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Price (USD)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={newPrice}
                        onChange={(e) => setNewPrice(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800 font-mono"
                        id="form-price"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Quantity Stock</label>
                      <input
                        type="number"
                        required
                        value={newInventory}
                        onChange={(e) => setNewInventory(Number(e.target.value))}
                        className="w-full px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800 font-mono"
                        id="form-inventory"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Category</label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full px-2 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800"
                        id="form-category"
                      >
                        <option>Apparel</option>
                        <option>Accessories</option>
                        <option>Mugs & Drinkware</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Thumbnail Image URL</label>
                      <input
                        type="url"
                        placeholder="Image URL link"
                        value={newThumbnail}
                        onChange={(e) => setNewThumbnail(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800 text-[11px]"
                        id="form-thumbnail"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-neutral-600 uppercase tracking-wider">Product Pitch Narrative</label>
                      <button
                        type="button"
                        disabled={isGeneratingDescription}
                        onClick={triggerAIGenerator}
                        className="flex items-center gap-1 text-[10px] uppercase font-bold text-neutral-700 hover:text-black px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200 cursor-pointer disabled:opacity-50"
                        id="trigger-ai-pitch"
                      >
                        <Sparkles className="h-3 w-3" /> {isGeneratingDescription ? 'Thinking...' : 'AI Smart Pitch'}
                      </button>
                    </div>
                    <textarea
                      rows={5}
                      placeholder="Detail elements like size guidelines, materials configurations, aesthetic layouts..."
                      value={newDescription}
                      onChange={(e) => setNewDescription(e.target.value)}
                      className="w-full p-2.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-neutral-800 font-sans resize-none"
                      id="form-description"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddingProduct(false);
                        setEditingProduct(null);
                      }}
                      className="px-4 py-2 hover:bg-neutral-200 text-neutral-700 text-xs font-bold uppercase rounded-lg cursor-pointer"
                      id="btn-cancel-prod"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase rounded-lg cursor-pointer flex items-center gap-1"
                      id="btn-submit-prod"
                    >
                      <Check className="h-4.5 w-4.5" /> {editingProduct ? 'Save Edits' : 'Publish Catalog Item'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Catalog Lists Table */}
          <div className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs divide-y divide-neutral-200">
                <thead className="bg-neutral-50 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Item details</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Inventory</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-150">
                  {products.map((p) => {
                    const isLowStock = p.inventory_quantity <= 15;
                    return (
                      <tr key={p.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="p-4 flex gap-3 items-center">
                          <img 
                            src={p.thumbnail} 
                            alt={p.title} 
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-cover rounded-lg bg-neutral-150 border border-neutral-200 shrink-0"
                          />
                          <div>
                            <span className="font-bold text-neutral-900 block select-all">{p.title}</span>
                            <span className="text-[10px] font-mono text-neutral-450 select-all">{p.handle}</span>
                          </div>
                        </td>
                        <td className="p-4 text-neutral-600 font-semibold">{p.category}</td>
                        <td className="p-4 text-neutral-900 font-bold font-sans">${p.price.toFixed(2)}</td>
                        <td className="p-4 font-mono">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            p.inventory_quantity === 0 ? 'bg-neutral-105 text-neutral-400 line-through' :
                            isLowStock ? 'bg-neutral-100 text-black border border-neutral-200' :
                            'bg-neutral-50 text-neutral-700 border border-neutral-150'
                          }`}>
                            {p.inventory_quantity} in stock
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-1.5 shrink-0">
                          <button
                            onClick={() => startEditProduct(p)}
                            className="p-1 px-2 text-black hover:bg-neutral-100 rounded transition-colors text-[11px] font-bold"
                            title="Modify attributes"
                            id={`edit-prod-btn-${p.id}`}
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1 px-2 text-rose-500 hover:bg-rose-50 rounded transition-colors text-[11px] font-bold"
                            title="Remove completely"
                            id={`del-prod-btn-${p.id}`}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* FULFILLMENT OMS ORDERS TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <h3 className="font-bold text-neutral-900 text-base">Simulated Customer Orders</h3>
          
          {orders.length === 0 ? (
            <div className="text-center p-12 bg-white border border-neutral-200 rounded-xl shadow-xs text-neutral-400">
              <ShoppingCart className="h-10 w-10 text-neutral-300 mx-auto mb-2 stroke-1" />
              <h4 className="font-bold text-neutral-800 text-sm">No orders recorded in sandbox session</h4>
              <p className="text-xs mt-1">Navigate to the Storefront tab, add products to the shopping basket, and complete checkout.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const totalItems = order.items.reduce((acc, item) => acc + item.quantity, 0);
                return (
                  <div key={order.id} className="bg-white border border-neutral-200/80 rounded-xl overflow-hidden shadow-xs divide-y divide-neutral-100">
                    {/* Header bar */}
                    <div className="p-4 bg-neutral-50 flex flex-col sm:flex-row justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-neutral-900 font-mono text-[13px] select-all">{order.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${
                            order.status === 'pending' ? 'bg-neutral-100 text-neutral-700 border-neutral-200' :
                            order.status === 'shipped' ? 'bg-black text-white border-black' :
                            order.status === 'fulfilled' ? 'bg-neutral-200 text-neutral-800 border-transparent' :
                            'bg-neutral-50 text-neutral-400 border-neutral-150'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                        <p className="text-neutral-450 mt-1">{order.created_at}</p>
                      </div>

                      <div className="sm:text-right space-y-1">
                        <p className="text-[11px] text-neutral-400 font-bold uppercase">Transaction Amount</p>
                        <p className="font-black text-sm text-neutral-900 font-sans">${order.total.toFixed(2)}</p>
                      </div>
                    </div>

                    {/* Middle items description */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-3">
                        <h4 className="font-bold uppercase tracking-wider text-[10px] text-neutral-400">Purchased Items ({totalItems})</h4>
                        {order.items.map(i => (
                          <div key={i.product.id} className="flex gap-2 items-center">
                            <span className="font-bold text-neutral-800 underline font-mono select-all shrink-0">x{i.quantity}</span>
                            <span className="text-neutral-600 line-clamp-1 flex-1">{i.product.title}</span>
                            <span className="font-semibold text-neutral-900">${(i.product.price * i.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-3 md:border-l md:pl-4 border-neutral-100">
                        <h4 className="font-bold uppercase tracking-wider text-[10px] text-neutral-400">Shipping destination details</h4>
                        <div className="text-neutral-600 space-y-1">
                          <p className="font-bold text-neutral-800">{order.customer_name}</p>
                          <p className="font-mono text-neutral-500 select-all">{order.customer_email}</p>
                          <p className="mt-1">{order.address.street}</p>
                          <p>{order.address.city}, {order.address.country} {order.address.zip}</p>
                        </div>
                      </div>
                    </div>

                    {/* Footer Operations Actions */}
                    <div className="p-4 flex justify-between items-center bg-neutral-50/50 text-xs">
                      <span className="text-neutral-400 italic">Simulated actions edit store inventory records instantly.</span>
                      
                      <div className="flex gap-2 shrink-0">
                        {order.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'shipped')}
                              className="px-3 py-1.5 bg-neutral-950 text-white rounded hover:bg-neutral-800 font-bold cursor-pointer transition-colors"
                              id={`ship-order-${order.id}`}
                            >
                              Dispatch/Ship
                            </button>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                              className="px-3 py-1.5 text-neutral-500 hover:text-rose-600 font-bold cursor-pointer transition-colors"
                              id={`cancel-order-${order.id}`}
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {order.status === 'shipped' && (
                          <button
                            onClick={() => handleUpdateOrderStatus(order.id, 'fulfilled')}
                            className="px-3 py-1.5 bg-emerald-600 text-white rounded hover:bg-emerald-700 font-bold cursor-pointer transition-colors"
                            id={`fulfill-order-${order.id}`}
                          >
                            Mark Fulfilled
                          </button>
                        )}
                        {(order.status === 'fulfilled' || order.status === 'cancelled') && (
                          <span className="text-neutral-400 font-medium">Operation completed</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
