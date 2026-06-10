import React, { useState, useEffect } from 'react';
import { Sliders, Plus, Trash2, Edit2, Check, ShieldAlert, ShoppingBag, Send, AlertTriangle } from 'lucide-react';
import { VENDORS, PRODUCTS, PRODUCTS as MockProducts, VENDORS as MockVendors, Vendor, Product } from '../data/mockData';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'metrics' | 'vendors' | 'products' | 'enquiries'>('metrics');

  const [vendorsList, setVendorsList] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem('shaadimarket_admin_vendors');
    return saved ? JSON.parse(saved) : MockVendors;
  });

  const [productsList, setProductsList] = useState<Product[]>(() => {
    const saved = localStorage.getItem('shaadimarket_admin_products');
    return saved ? JSON.parse(saved) : MockProducts;
  });

  const [enquiries, setEnquiries] = useState<any[]>([]);

  useEffect(() => {
    const loadedAll = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    setEnquiries(loadedAll);
  }, [activeTab]);

  // Form states to add custom vendor
  const [vForm, setVForm] = useState({
    name: '',
    category: 'Venkues',
    district: 'Gaya',
    startingPrice: '₹40,050',
    description: '',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600'
  });

  // Form states to add custom product
  const [pForm, setPForm] = useState({
    title: '',
    category: 'Gifting Packs',
    price: 999,
    stock: 50,
    description: '',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600'
  });

  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vForm.name || !vForm.description) {
      alert('Fill mock vendor details first.');
      return;
    }

    const newV: Vendor = {
      id: 'v_adm_' + Date.now(),
      name: vForm.name,
      category: vForm.category,
      district: vForm.district as any,
      startingPrice: vForm.startingPrice,
      description: vForm.description,
      image: vForm.image,
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      experience: '5+ Years',
      serviceArea: 'Gaya & Nawada',
      whatsapp: '+917667845540',
      phone: '+917667845540',
      reviews: [{ id: 'rev_1', userName: 'Administrator', rating: 5, date: '2026-06-05', comment: 'Verified premium host listing.' }],
      packages: [{ name: 'All Inclusive Wedding Pack', price: vForm.startingPrice, features: ['Includes standard catering and stage flowers'] }],
      gallery: [vForm.image]
    };

    const updated = [newV, ...vendorsList];
    setVendorsList(updated);
    localStorage.setItem('shaadimarket_admin_vendors', JSON.stringify(updated));
    setVForm({
      name: '',
      category: 'Venues',
      district: 'Gaya',
      startingPrice: '₹40,050',
      description: '',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600'
    });
    alert('Mock vendor created in database successfully!');
  };

  const handleDeleteVendor = (id: string) => {
    const updated = vendorsList.filter((v) => v.id !== id);
    setVendorsList(updated);
    localStorage.setItem('shaadimarket_admin_vendors', JSON.stringify(updated));
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pForm.title || !pForm.description) {
      alert('Fill product title and description first.');
      return;
    }

    const newP: Product = {
      id: 'p_adm_' + Date.now(),
      title: pForm.title,
      category: pForm.category,
      price: Number(pForm.price),
      rating: 5.0,
      reviewsCount: 1,
      image: pForm.image,
      description: pForm.description,
      stock: Number(pForm.stock),
      deliveryInfo: 'Free 48 hours local delivery to Gaya & Nawada',
      gallery: [pForm.image],
      weddingType: 'General',
      variants: ['Red', 'Gold']
    };

    const updated = [newP, ...productsList];
    setProductsList(updated);
    localStorage.setItem('shaadimarket_admin_products', JSON.stringify(updated));
    setPForm({
      title: '',
      category: 'Gifting Packs',
      price: 999,
      stock: 50,
      description: '',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600'
    });
    alert('Mock product catalog entry logged successfully!');
  };

  const handleDeleteProduct = (id: string) => {
    const updated = productsList.filter((p) => p.id !== id);
    setProductsList(updated);
    localStorage.setItem('shaadimarket_admin_products', JSON.stringify(updated));
  };

  return (
    <div id="admin-dashboard-master" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Title */}
      <div className="space-y-1.5 border-b border-amber-200/20 pb-5 text-left">
        <span className="text-xs uppercase tracking-widest font-black text-[#5C0612] block">Super Admin directory</span>
        <h2 className="text-3xl font-serif-wedding font-black text-[#5C0612]">Marketplace Admin Portal</h2>
        <p className="text-xs text-gray-400 font-medium font-sans">Modify mock listings databases, check host analytics, and monitor global enquiries.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side Tab Shortcuts */}
        <aside className="w-full lg:w-56 shrink-0 bg-white rounded-2xl border border-amber-200/25 p-4 space-y-2 shadow-sm h-fit">
          {[
            { id: 'metrics', lbl: 'System Overview', icon: Sliders },
            { id: 'vendors', lbl: `Manage Vendors (${vendorsList.length})`, icon: Plus },
            { id: 'products', lbl: `Manage Products (${productsList.length})`, icon: ShoppingBag },
            { id: 'enquiries', lbl: `Monitor Leads (${enquiries.length})`, icon: Send }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-xs font-bold transition ${
                activeTab === tab.id
                  ? 'bg-[#5C0612] text-amber-50 shadow-sm'
                  : 'text-gray-700 hover:bg-amber-50/20'
              }`}
            >
              <tab.icon className="w-4.5 h-4.5 shrink-0" />
              <span>{tab.lbl}</span>
            </button>
          ))}
        </aside>

        {/* Central Display Segment */}
        <div className="flex-1 bg-white rounded-2xl border border-amber-200/25 p-6 sm:p-8 shadow-sm">
          
          {/* METRICS Tab Content */}
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Platform Health & Databases</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-amber-50/20 rounded-xl border border-amber-100/50">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Total Hosted Vendors</span>
                  <span className="text-3xl font-black text-gray-950 block pt-1">{vendorsList.length}</span>
                </div>
                <div className="p-4 bg-amber-50/20 rounded-xl border border-amber-100/50">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Shopping Catalog Items</span>
                  <span className="text-3xl font-black text-gray-950 block pt-1">{productsList.length}</span>
                </div>
                <div className="p-4 bg-amber-50/20 rounded-xl border border-amber-100/50">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Enquiry Queries Lodged</span>
                  <span className="text-3xl font-black text-[#5C0612] block pt-1">{enquiries.length}</span>
                </div>
                <div className="p-4 bg-amber-50/20 rounded-xl border border-amber-100/50">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Bihari Districts Covered</span>
                  <span className="text-3xl font-black text-emerald-800 block pt-1">2 Areas</span>
                </div>
              </div>

              <div className="p-5 bg-yellow-50 rounded-xl border border-yellow-200/40 flex items-start space-x-3 mt-4 text-xs font-normal text-yellow-900 leading-relaxed">
                <AlertTriangle className="w-5 h-5 text-yellow-700 shrink-0 mt-0.5" />
                <p>
                  <strong>Admin warning notice:</strong> Actions taken on these databases will modify items in client local storage during your active session. To refresh standard values, clean browser session storage.
                </p>
              </div>
            </div>
          )}

          {/* VENDORS DATABASE MANAGER */}
          {activeTab === 'vendors' && (
            <div className="space-y-8">
              
              {/* Form creation */}
              <form onSubmit={handleAddVendor} className="bg-[#FCFBF7] rounded-xl border border-amber-100 p-5 space-y-4">
                <h4 className="font-serif-wedding font-black text-sm text-[#5C0612]">Add Brand New Wedding Vendor</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Vendor business Name</label>
                    <input
                      type="text"
                      required
                      value={vForm.name}
                      onChange={(e) => setVForm({ ...vForm, name: e.target.value })}
                      placeholder="e.g. Swaraj Lawn & Catering"
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Starting Pricing Tag</label>
                    <input
                      type="text"
                      required
                      value={vForm.startingPrice}
                      onChange={(e) => setVForm({ ...vForm, startingPrice: e.target.value })}
                      placeholder="e.g. ₹45,000 per sangeet"
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Business category</label>
                    <select
                      value={vForm.category}
                      onChange={(e) => setVForm({ ...vForm, category: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    >
                      <option value="Venues">Banquet Venue Lawns</option>
                      <option value="Decorators">Stage Decorators</option>
                      <option value="Photographers">Bridal Video & Photos</option>
                      <option value="Caterers">Wedding Sweets & Catering</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Bihar area</label>
                    <select
                      value={vForm.district}
                      onChange={(e) => setVForm({ ...vForm, district: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    >
                      <option value="Gaya">Gaya District</option>
                      <option value="Nawada">Nawada District</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Short description card bio</label>
                  <textarea
                    rows={2}
                    required
                    value={vForm.description}
                    onChange={(e) => setVForm({ ...vForm, description: e.target.value })}
                    placeholder="Short description of the decorations styles or banquet capacity..."
                    className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-4 py-2 rounded font-bold uppercase text-[10px] tracking-widest cursor-pointer"
                >
                  Confirm and Add Vendor
                </button>
              </form>

              {/* Vendors List display table */}
              <div className="space-y-3 pt-4">
                <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest block">Active database records</span>
                
                <div className="overflow-x-auto border rounded-xl border-amber-100 shadow-sm bg-[#FCFBF7]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F7F4EB] border-b text-gray-500 font-bold uppercase text-[9px] tracking-wider">
                      <tr>
                        <th className="p-3">Vendor business</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Pricing</th>
                        <th className="p-3">District</th>
                        <th className="p-3 text-right">Settings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-100/50 bg-white">
                      {vendorsList.map((v) => (
                        <tr key={v.id}>
                          <td className="p-3 font-semibold text-gray-900">{v.name}</td>
                          <td className="p-3 text-gray-500">{v.category}</td>
                          <td className="p-3 font-bold text-gray-900">{v.startingPrice}</td>
                          <td className="p-3 text-gray-650">{v.district}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteVendor(v.id)}
                              className="text-red-655 font-bold hover:underline"
                            >
                              Archive
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* PRODUCTS DATABASE MANAGER */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              
              {/* Product create Form */}
              <form onSubmit={handleAddProduct} className="bg-[#FCFBF7] rounded-xl border border-amber-100 p-5 space-y-4">
                <h4 className="font-serif-wedding font-black text-sm text-[#5C0612]">Host Ceremony & Gift Hamper Item</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Product Name title</label>
                    <input
                      type="text"
                      required
                      value={pForm.title}
                      onChange={(e) => setPForm({ ...pForm, title: e.target.value })}
                      placeholder="e.g. Traditional Red Prasad Thali Set"
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Starting Item Cost (₹)</label>
                    <input
                      type="number"
                      required
                      value={pForm.price}
                      onChange={(e) => setPForm({ ...pForm, price: Number(e.target.value) })}
                      placeholder="999"
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Product category</label>
                    <select
                      value={pForm.category}
                      onChange={(e) => setPForm({ ...pForm, category: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    >
                      <option value="Puja Kits">Hindu Puja Items</option>
                      <option value="Nikah Kits">Muslim Nikah Supplies</option>
                      <option value="Gift Hampers">Sweets & Dry-Fruits</option>
                      <option value="Accessories">Wedding apparel</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Storage Stock Level</label>
                    <input
                      type="number"
                      required
                      value={pForm.stock}
                      onChange={(e) => setPForm({ ...pForm, stock: Number(e.target.value) })}
                      className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">Short description card bio</label>
                  <textarea
                    rows={2}
                    required
                    value={pForm.description}
                    onChange={(e) => setPForm({ ...pForm, description: e.target.value })}
                    placeholder="Describe content materials inside the ceremonial hamper list..."
                    className="w-full text-xs p-2.5 bg-white border border-amber-150 rounded-lg focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-4 py-2 rounded font-bold uppercase text-[10px] tracking-widest cursor-pointer"
                >
                  Create Shopping Entry
                </button>
              </form>

              {/* Products listing display table */}
              <div className="space-y-3 pt-4">
                <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest block">Active database records</span>
                
                <div className="overflow-x-auto border rounded-xl border-amber-100 shadow-sm bg-[#FCFBF7]">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#F7F4EB] border-b text-gray-500 font-bold uppercase text-[9px] tracking-wider">
                      <tr>
                        <th className="p-3">Product Title</th>
                        <th className="p-3">Category</th>
                        <th className="p-3">Price Cost</th>
                        <th className="p-3">Vetted Stock</th>
                        <th className="p-3 text-right">Settings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-amber-100/50 bg-white">
                      {productsList.map((p) => (
                        <tr key={p.id}>
                          <td className="p-3 font-semibold text-gray-900">{p.title}</td>
                          <td className="p-3 text-gray-500">{p.category}</td>
                          <td className="p-3 font-bold text-[#5C0612]">₹{p.price.toLocaleString()}</td>
                          <td className="p-3 text-gray-650">{p.stock} units</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="text-red-655 font-bold hover:underline"
                            >
                              Archive
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ADMIN ENQUIRIES MONITOR */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Monitor Global Leads ledger</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37] mb-4"></div>

              {enquiries.length === 0 ? (
                <div className="bg-[#FCFBF7] p-8 rounded-xl border border-dashed border-amber-250 text-center">
                  <p className="text-xs text-gray-500">No active bookings, planner consultations or vendor leads registered yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="p-4 bg-[#FCFBF7] border rounded-xl text-xs">
                      <div className="flex flex-wrap items-center justify-between border-b border-amber-100 pb-2 mb-2 gap-2">
                        <span className="font-bold text-[#5C0612] uppercase text-[10px] tracking-wider bg-amber-100/50 px-2.5 py-0.5 rounded">
                          {enq.type} Form Lead
                        </span>
                        <div className="text-gray-400 font-semibold">{enq.date} • district: {enq.district}</div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1.5 leading-tight">
                        <div>
                          <span className="text-gray-400 block font-bold">Sender Customer</span>
                          <span className="font-semibold text-gray-950">{enq.userName} ({enq.phone})</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block font-bold">Requested Destination Target</span>
                          <span className="font-semibold text-gray-950 text-[#5C0612]">{enq.targetName}</span>
                        </div>
                      </div>

                      {enq.message && (
                        <div className="pt-3 border-t border-amber-50 mt-3">
                          <p className="text-gray-650 italic">“{enq.message}”</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
