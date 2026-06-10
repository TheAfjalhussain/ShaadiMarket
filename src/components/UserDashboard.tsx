import React, { useState, useEffect } from 'react';
import { User, Heart, Send, ShoppingBag, ShieldCheck, Star, MapPin, Trash2, LogOut, Phone } from 'lucide-react';
import { Vendor, Product, PRODUCTS, VENDORS } from '../data/mockData';

interface UserDashboardProps {
  onNavigate: (page: string, params?: any) => void;
  savedVendorIds: string[];
  onToggleSaveVendor: (id: string) => void;
  wishlistProductIds: string[];
  onToggleWishlistProduct: (id: string) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
}

export default function UserDashboard({
  onNavigate,
  savedVendorIds,
  onToggleSaveVendor,
  wishlistProductIds,
  onToggleWishlistProduct,
  onAddToCart
}: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'wishlist' | 'enquiries' | 'orders'>('profile');

  // Load Submitted Enquiries from localStorage
  const [enquiries, setEnquiries] = useState<any[]>([]);
  // Load Placed orders from localStorage
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const loadedEnq = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    const loadedOrd = JSON.parse(localStorage.getItem('shaadimarket_orders') || '[]');
    setEnquiries(loadedEnq);
    setOrders(loadedOrd);
  }, [activeTab]);

  const handleDeleteEnquiry = (id: string) => {
    const updated = enquiries.filter(enq => enq.id !== id);
    setEnquiries(updated);
    localStorage.setItem('shaadimarket_enquiries', JSON.stringify(updated));
  };

  const handleQuickAddProduct = (prod: Product) => {
    onAddToCart(prod, 1, prod.variants?.[0] || undefined);
    alert(`Added "${prod.title}" to your wedding products cart!`);
  };

  // Get hydrated lists of saved items
  const savedVendorsHydrated = VENDORS.filter(v => savedVendorIds.includes(v.id));
  const wishlistProductsHydrated = PRODUCTS.filter(p => wishlistProductIds.includes(p.id));

  return (
    <div id="user-dashboard-wrapper" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-amber-200/20 pb-5 gap-4">
        <div className="text-left">
          <span className="text-xs uppercase tracking-widest font-black text-[#5C0612] block">Bridal Planning Panel</span>
          <h2 className="text-3xl font-serif-wedding font-black text-[#5C0612]">My Profile & Planner</h2>
          <p className="text-xs text-gray-500 font-medium">Verify your registered enquiries, product orders, and saved vendors from Gaya or Nawada.</p>
        </div>

        <button
          onClick={() => {
            alert('Safely logged out of ShaadiMarket simulator.');
            onNavigate('home');
          }}
          className="flex items-center space-x-1.5 px-4 py-2 border border-red-200 rounded-full text-xs text-red-655 hover:bg-red-50/50 uppercase font-bold transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side Tab bar shortcuts */}
        <aside className="w-full lg:w-56 shrink-0 bg-white rounded-2xl border border-amber-200/25 p-4 space-y-2 shadow-sm h-fit">
          {[
            { id: 'profile', lbl: 'Profile Overview', icon: User },
            { id: 'wishlist', lbl: `My Favorites (${savedVendorIds.length + wishlistProductIds.length})`, icon: Heart },
            { id: 'enquiries', lbl: `Meeting Logs (${enquiries.length})`, icon: Send },
            { id: 'orders', lbl: `Placed Orders (${orders.length})`, icon: ShoppingBag }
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
        <div className="flex-1 bg-white rounded-2xl border border-amber-200/20 p-6 sm:p-8 shadow-sm">
          
          {/* PROFILE Tab Content */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-bold text-[#5C0612] text-xl">Account Credentials</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37]"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Registered Full Name</span>
                  <p className="text-sm font-semibold text-gray-900 border-b pb-2">Amit Keshri</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Contact Phone Number</span>
                  <p className="text-sm font-semibold text-gray-900 border-b pb-2">+91 7667845540</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Email Address</span>
                  <p className="text-sm font-semibold text-gray-900 border-b pb-2">amit.keshri@gmail.com</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Wedding Service District</span>
                  <p className="text-sm font-semibold text-gray-900 border-b pb-2">Gaya District</p>
                </div>
              </div>

              <div className="bg-amber-100/30 p-5 rounded-xl border border-amber-200/20 space-y-2 mt-4">
                <h4 className="font-serif-wedding font-bold text-[#5C0612] text-sm flex items-center">
                  <ShieldCheck className="w-4 h-4 text-green-700 mr-1.5" /> Simulation Sandbox Active
                </h4>
                <p className="text-xs text-gray-650 leading-relaxed">
                  Your client account is simulated locally. You can use the top bar to swap between customer view, vendor panel, and admin portal to verify complex interactions.
                </p>
              </div>
            </div>
          )}

          {/* WISHLIST Tab Content */}
          {activeTab === 'wishlist' && (
            <div className="space-y-8">
              
              {/* Saved Vendors list */}
              <div className="space-y-4">
                <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">Favorite Wedding Vendors ({savedVendorsHydrated.length})</h4>
                
                {savedVendorsHydrated.length === 0 ? (
                  <p className="text-xs text-gray-500 italic pb-2">No bookmark vendors saved yet. Tap heart icons on catalog cards.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedVendorsHydrated.map((v) => (
                      <div
                        key={v.id}
                        onClick={() => onNavigate('vendor-detail', { id: v.id })}
                        className="bg-[#FCFBF7] rounded-xl border border-amber-100 p-3 flex gap-3 relative hover:border-amber-400 cursor-pointer"
                      >
                        <img src={v.image} alt={v.name} className="w-14 h-14 rounded object-cover border" />
                        <div className="text-left min-w-0 flex-1 space-y-0.5">
                          <span className="text-[8px] bg-amber-100 text-[#5C0612] font-black uppercase px-2 rounded">{v.category}</span>
                          <h5 className="font-serif-wedding font-bold text-xs truncate text-[#5C0612]">{v.name}</h5>
                          <p className="text-[9px] text-gray-400 font-semibold">{v.district} • starting {v.startingPrice}</p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSaveVendor(v.id);
                          }}
                          className="text-red-500 shrink-0 font-bold self-center p-1"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Wishlist Products list */}
              <div className="space-y-4 pt-4 border-t border-amber-100/50">
                <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">Wishlist Ceremony Essentials ({wishlistProductsHydrated.length})</h4>
                
                {wishlistProductsHydrated.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">No ceremony kits wishlisted. Explore products library.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistProductsHydrated.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => onNavigate('product-detail', { id: p.id })}
                        className="bg-[#FCFBF7] rounded-xl border border-amber-100 p-3 flex gap-3 relative hover:border-amber-400 cursor-pointer"
                      >
                        <img src={p.image} alt={p.title} className="w-14 h-14 rounded object-cover border" />
                        <div className="text-left min-w-0 flex-1 space-y-0.5">
                          <span className="text-[8px] bg-neutral-100 text-gray-500 font-extrabold px-2 rounded">{p.category}</span>
                          <h5 className="font-serif-wedding font-bold text-xs truncate text-gray-950">{p.title}</h5>
                          <p className="text-[10px] text-gray-900 font-black">₹{p.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center space-x-1.5 shrink-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickAddProduct(p);
                            }}
                            className="bg-amber-100 text-[#5C0612] p-1.5 rounded"
                          >
                            Add
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleWishlistProduct(p.id);
                            }}
                            className="text-red-500 font-bold p-1"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ENQUIRIES Tab Content */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-bold text-[#5C0612] text-xl">My Meeting & Enquiry logs</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37] mb-4"></div>

              {enquiries.length === 0 ? (
                <div className="bg-[#FCFBF7] p-8 rounded-xl border border-dashed border-amber-250 text-center">
                  <p className="text-xs text-gray-500">No active enquiries lodged. Submit availability queries inside vendor detail profiles.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="p-4 bg-[#FCFBF7] rounded-xl border border-amber-150 relative text-xs">
                      
                      {/* Delete log trigger option */}
                      <button
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="absolute top-4 right-4 p-1 hover:bg-amber-100 rounded text-red-655 transition"
                        title="Delete log"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="bg-[#5C0612]/10 text-[#5C0612] font-black text-[9px] px-2 py-0.5 rounded uppercase">
                          {enq.type} Enquiry
                        </span>
                        <span className="text-gray-400 font-semibold">{enq.date}</span>
                        <span className="inline-flex items-center text-xs text-amber-700 font-bold">
                          ● Status: {enq.status}
                        </span>
                      </div>

                      <h4 className="font-serif-wedding font-black text-[#5C0612] text-sm pt-2">
                        Target Name: {enq.targetName}
                      </h4>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 dark:border-amber-100 border-t border-amber-100/40 mt-3 text-[11px] leading-tight">
                        <div>
                          <span className="text-gray-400 font-bold block">Wedding Date</span>
                          <span className="font-semibold text-gray-950">{enq.weddingDate}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-bold block">Bihar District</span>
                          <span className="font-semibold text-gray-950">{enq.district}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-bold block">Package Choice</span>
                          <span className="font-semibold text-gray-955 truncate block max-w-full">{enq.packageSelection || 'N/A'}</span>
                        </div>
                      </div>

                      {enq.message && (
                        <div className="pt-3 border-t border-amber-100/40 mt-3">
                          <span className="text-gray-400 font-bold block text-[10px]">Your Special Request Message:</span>
                          <p className="text-gray-650 italic leading-snug">“{enq.message}”</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ORDERS CODE */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-bold text-[#5C0612] text-xl">My Placed Orders (Ceremony Essentials & Gifts)</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37] mb-4"></div>

              {orders.length === 0 ? (
                <div className="bg-[#FCFBF7] p-8 rounded-xl border border-dashed border-amber-250 text-center">
                  <p className="text-xs text-gray-500">No product orders located. Try checking out items from shopping cart.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="p-4 bg-[#FCFBF7] border border-amber-100 rounded-xl relative text-xs text-left">
                      
                      <div className="flex justify-between items-baseline border-b border-amber-100/50 pb-2 mb-3">
                        <div>
                          <span className="text-[10px] text-gray-400 font-bold block">Order ID</span>
                          <span className="font-bold text-[#5C0612]">{ord.id}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-gray-400 font-bold block">Purchased Date</span>
                          <span className="font-semibold text-gray-950">{ord.date}</span>
                        </div>
                      </div>

                      {/* Items loop */}
                      <div className="space-y-2.5">
                        {ord.items.map((it: any, iIdx: number) => (
                          <div key={iIdx} className="flex items-center space-x-3 text-[11px] leading-tight">
                            <img src={it.image} alt={it.productTitle} className="w-8 h-8 rounded object-cover border" />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-bold text-gray-800 truncate">{it.productTitle}</h5>
                              <p className="text-gray-400 text-[10px]">Qty: {it.quantity} • {it.variant || 'Standard'}</p>
                            </div>
                            <span className="font-extrabold text-gray-900 shrink-0">₹{(it.price * it.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>

                      {/* Summary calculations block */}
                      <div className="pt-3 border-t border-amber-100 mt-3 flex flex-wrap justify-between items-center bg-amber-50/20 p-2 rounded gap-2 text-[11px]">
                        <div>
                          <span className="text-gray-500">Shipping To: </span>
                          <span className="font-extrabold text-gray-900">{ord.address}, {ord.district}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Calculated Sum Paid: </span>
                          <span className="font-extrabold text-[#5C0612] text-sm">₹{ord.subtotal?.toLocaleString()}</span>
                        </div>
                      </div>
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
