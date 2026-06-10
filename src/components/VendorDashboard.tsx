import React, { useState, useEffect } from 'react';
import { Briefcase, Sliders, Send, MessageSquare, CheckCircle2, ShieldCheck, Plus, Trash2, Clock } from 'lucide-react';
import { VENDORS, Vendor } from '../data/mockData';

interface VendorDashboardProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function VendorDashboard({ onNavigate }: VendorDashboardProps) {
  // Use a simulated logged-in vendor. Let's use first vendor: "Madhur Milan Lawn"
  const defaultVen = VENDORS[0]; 
  
  const [vendorObj, setVendorObj] = useState<Vendor>(() => {
    const saved = localStorage.getItem('shaadimarket_vendor_profile');
    return saved ? JSON.parse(saved) : defaultVen;
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'packages' | 'enquiries'>('overview');
  const [enquiries, setEnquiries] = useState<any[]>([]);

  // Load enquiries from localStorage on mount and filter matching this vendor's name
  useEffect(() => {
    const loadedAll = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    // Filter enquiries where targetName equals our vendor name
    const matching = loadedAll.filter((enq: any) => enq.targetName === vendorObj.name);
    setEnquiries(matching);
  }, [vendorObj, activeTab]);

  const handleUpdateStatus = (id: string, newStatus: 'Accepted' | 'Declined' | 'Done') => {
    const loadedAll = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    const updated = loadedAll.map((enq: any) => {
      if (enq.id === id) {
        return { ...enq, status: newStatus };
      }
      return enq;
    });
    localStorage.setItem('shaadimarket_enquiries', JSON.stringify(updated));
    
    // Set matching state directly
    const matching = updated.filter((enq: any) => enq.targetName === vendorObj.name);
    setEnquiries(matching);
    alert(`Enquiry status successfully advanced to [${newStatus}]`);
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('shaadimarket_vendor_profile', JSON.stringify(vendorObj));
    alert('Vendor business card profile successfully modified and persisted.');
  };

  const handleAddPackage = () => {
    const title = prompt('Enter Package title (e.g. VIP Gold Bridal Package):');
    if (!title) return;
    const price = prompt('Enter pricing (e.g. ₹1,20,000 for standard):');
    if (!price) return;
    const desc = prompt('Enter description details separated by comma:');
    if (!desc) return;

    const newPack = {
      title,
      price,
      details: desc.split(',').map((d) => d.trim())
    };

    const updated = {
      ...vendorObj,
      packages: [...vendorObj.packages, newPack]
    };
    setVendorObj(updated);
    localStorage.setItem('shaadimarket_vendor_profile', JSON.stringify(updated));
  };

  const handleDeletePackage = (idx: number) => {
    const updatedPacks = vendorObj.packages.filter((_, i) => i !== idx);
    const updated = {
      ...vendorObj,
      packages: updatedPacks
    };
    setVendorObj(updated);
    localStorage.setItem('shaadimarket_vendor_profile', JSON.stringify(updated));
  };

  return (
    <div id="vendor-dashboard-wrapper" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Editorial Title banner */}
      <div className="space-y-1.5 border-b border-amber-200/20 pb-5 text-left">
        <span className="text-xs uppercase tracking-widest font-black text-amber-600 block">Vendor business panel</span>
        <h2 className="text-3xl font-serif-wedding font-black text-[#5C0612] flex items-center">
          <Briefcase className="w-7 h-7 mr-2 text-[#D4AF37]" /> business Owner console
        </h2>
        <p className="text-xs text-gray-400 font-medium">Managing listings for: <span className="text-[#5C0612] font-black">{vendorObj.name}</span> • Swarajpuri, Gaya</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Left Side Tab Shortcuts */}
        <aside className="w-full lg:w-56 shrink-0 bg-white rounded-2xl border border-amber-200/25 p-4 space-y-2 shadow-sm h-fit">
          {[
            { id: 'overview', lbl: 'Owner Dashboard', icon: Sliders },
            { id: 'profile', lbl: 'Configure Profile', icon: ShieldCheck },
            { id: 'packages', lbl: `My Packages (${vendorObj.packages.length})`, icon: Plus },
            { id: 'enquiries', lbl: `leads Inbox (${enquiries.length})`, icon: Send }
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
        <div className="flex-1 bg-white rounded-2xl border border-[#FCFBF7] p-6 sm:p-8 shadow-sm">
          
          {/* OVERVIEW Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Overview Performance Metrics</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-amber-50/30 rounded-xl border border-amber-250/30">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Estimated Profile Views</span>
                  <span className="text-3xl font-black text-[#5C0612] block pt-1.5">3,450</span>
                  <span className="text-[9px] text-green-700 font-bold block pt-1">↑ 12% vs last month</span>
                </div>
                <div className="p-4 bg-amber-50/30 rounded-xl border border-amber-250/30">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">WhatsApp Clicks</span>
                  <span className="text-3xl font-black text-green-700 block pt-1.5">432</span>
                  <span className="text-[9px] text-gray-400 font-semibold block pt-1">Direct inquiries</span>
                </div>
                <div className="p-4 bg-amber-50/30 rounded-xl border border-amber-250/30">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Active Rating</span>
                  <span className="text-3xl font-black text-amber-600 block pt-1.5">{vendorObj.rating} / 5.0</span>
                  <span className="text-[9px] text-gray-400 font-semibold block pt-1">{vendorObj.reviewsCount} checked hosts</span>
                </div>
                <div className="p-4 bg-amber-50/30 rounded-xl border border-amber-250/30">
                  <span className="text-[10px] text-gray-500 uppercase font-black block tracking-wider">Pending Leads</span>
                  <span className="text-3xl font-black text-blue-700 block pt-1.5">{enquiries.filter(e => e.status === 'Pending').length}</span>
                  <span className="text-[9px] text-gray-400 font-semibold block pt-1">Needs callback</span>
                </div>
              </div>

              <div className="bg-amber-100/30 p-5 rounded-xl border border-amber-200/20 mt-4 space-y-1.5">
                <h4 className="font-serif-wedding font-bold text-[#5C0612] text-sm">Verified Badging Status</h4>
                <p className="text-xs text-gray-650 leading-relaxed">
                  Your business card currently has the <span className="font-bold text-[#5C0612]">“Shaadi Verified” badge</span>. This badge guarantees to local family planners that you maintain 100% pricing transparency and verified emergency backups inside Swarajpuri.
                </p>
              </div>
            </div>
          )}

          {/* PROFILE Tab Content */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-6">
              <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Configure My Business Card Profile</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Business Listing Name</label>
                  <input
                    type="text"
                    value={vendorObj.name}
                    onChange={(e) => setVendorObj({ ...vendorObj, name: e.target.value })}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Starting Package Pricing</label>
                  <input
                    type="text"
                    value={vendorObj.startingPrice}
                    onChange={(e) => setVendorObj({ ...vendorObj, startingPrice: e.target.value })}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Bihar District</label>
                  <select
                    value={vendorObj.district}
                    onChange={(e) => setVendorObj({ ...vendorObj, district: e.target.value as any })}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg outline-none"
                  >
                    <option value="Gaya">Gaya</option>
                    <option value="Nawada">Nawada</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Business Brief description</label>
                <textarea
                  rows={3}
                  value={vendorObj.description}
                  onChange={(e) => setVendorObj({ ...vendorObj, description: e.target.value })}
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
              >
                Persist Business Details
              </button>
            </form>
          )}

          {/* PACKAGES Tab Content */}
          {activeTab === 'packages' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Service Packages & Pricing Catalog</h3>
                <button
                  onClick={handleAddPackage}
                  className="bg-[#5C0612] text-white hover:bg-black text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-lg"
                >
                  + Create New Package
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {vendorObj.packages.map((pack, idx) => (
                  <div key={idx} className="p-4 bg-[#FCFBF7] border border-amber-100 rounded-xl relative text-xs">
                    <button
                      onClick={() => handleDeletePackage(idx)}
                      className="absolute top-4 right-4 p-1 hover:bg-red-50 text-red-655 rounded transition"
                      title="Delete Package"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <h4 className="font-serif-wedding font-bold text-[#5C0612] text-base">{pack.title}</h4>
                    <span className="font-black text-rose-850 text-sm block mt-1">{pack.price}</span>
                    
                    <div className="space-y-1 mt-3 pl-3 border-l border-amber-250">
                      {pack.details.map((d, dIdx) => (
                        <p key={dIdx} className="text-[11px] text-gray-650 flex items-center">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 mr-2 shrink-0" />
                          <span>{d}</span>
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LEADS ENQUIRIES INBOX */}
          {activeTab === 'enquiries' && (
            <div className="space-y-6">
              <h3 className="font-serif-wedding font-black text-[#5C0612] text-xl">Leads Inbox: Host inquiries</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37] mb-4"></div>

              {enquiries.length === 0 ? (
                <div className="bg-[#FCFBF7] p-8 rounded-xl border border-dashed border-amber-250 text-center">
                  <p className="text-xs text-gray-500">No client enquiries found in local database yet. Go search or test booking.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div key={enq.id} className="p-4 bg-[#FCFBF7] rounded-xl border border-amber-150 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-gray-400 font-semibold flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1" /> Checked Date: {enq.date}
                        </span>
                        <div className="flex items-center space-x-1.5">
                          <button
                            onClick={() => handleUpdateStatus(enq.id, 'Accepted')}
                            className="bg-green-100 hover:bg-green-200 text-green-800 text-[10px] px-2.5 py-1 rounded"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(enq.id, 'Declined')}
                            className="bg-red-100 hover:bg-red-250 text-red-800 text-[10px] px-2.5 py-1 rounded"
                          >
                            Decline
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-bold">Lodge Host Name</span>
                          <span className="font-semibold text-gray-950">{enq.userName} ({enq.phone})</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-bold">Planned Date</span>
                          <span className="font-semibold text-gray-950">{enq.weddingDate}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-bold">Selected Package Level</span>
                          <span className="font-semibold text-gray-955">{enq.packageSelection || 'N/A'}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="text-gray-400 block font-bold">Call status</span>
                          <span className="font-extrabold text-[#5C0612] bg-amber-100/30 px-3 py-1 rounded">{enq.status}</span>
                        </div>
                      </div>

                      {enq.message && (
                        <div className="pt-3 border-t border-amber-100/40 mt-3">
                          <span className="text-gray-400 block font-bold text-[10px]">Client Description:</span>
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
