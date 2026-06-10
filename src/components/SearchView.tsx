import React, { useState, useEffect, useMemo } from 'react';
import { Search, Sparkles, MapPin, ArrowRight, Star, ShoppingCart, Clock, X } from 'lucide-react';
import { VENDORS, PRODUCTS, COLLECTIONS, SERVICES, Vendor, Product, Collection } from '../data/mockData';

interface SearchViewProps {
  onNavigate: (page: string, params?: any) => void;
  onClose: () => void;
}

export default function SearchView({ onNavigate, onClose }: SearchViewProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'vendors' | 'products' | 'collections'>('all');
  
  // Recent searches simulation stored in localStorage
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('shaadimarket_recent_searches') || '[]');
  });

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const list: string[] = [];
    
    VENDORS.forEach(v => {
      if (v.name.toLowerCase().includes(q)) list.push(v.name);
    });
    PRODUCTS.forEach(p => {
      if (p.title.toLowerCase().includes(q)) list.push(p.title);
    });
    COLLECTIONS.forEach(c => {
      if (c.title.toLowerCase().includes(q)) list.push(c.title);
    });
    return Array.from(new Set(list)).slice(0, 5);
  }, [query]);

  const handleSearchTrigger = (searchVal: string) => {
    if (!searchVal.trim()) return;
    setQuery(searchVal);
    
    // Add to recent searches securely
    setRecentSearches((prev) => {
      const filtered = prev.filter(s => s !== searchVal);
      const updated = [searchVal, ...filtered].slice(0, 5);
      localStorage.setItem('shaadimarket_recent_searches', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('shaadimarket_recent_searches');
  };

  // Compute matching items across arrays
  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return { vendors: [], products: [], collections: [] };

    const vendors = VENDORS.filter(v => 
      v.name.toLowerCase().includes(q) || 
      v.category.toLowerCase().includes(q) || 
      v.description.toLowerCase().includes(q)
    );

    const products = PRODUCTS.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q)
    );

    const collections = COLLECTIONS.filter(c => 
      c.title.toLowerCase().includes(q) || 
      c.description.toLowerCase().includes(q)
    );

    return { vendors, products, collections };
  }, [query]);

  const totalResultsCount = results.vendors.length + results.products.length + results.collections.length;

  return (
    <div id="global-search-overlay" className="fixed inset-0 bg-[#FCFBF7] z-50 overflow-y-auto pb-12">
      
      {/* Top sticky search input bar */}
      <div className="sticky top-0 bg-white border-b border-amber-200/40 p-4 sm:p-6 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center space-x-4">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="w-5 h-5 text-amber-600" />
            </span>
            <input
              type="text"
              id="global-search-bar-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search banquet lawns, caterers, makeup artists, Nikah kits or return gifts..."
              className="w-full pl-10 pr-10 py-3 border-2 border-amber-200/60 bg-[#FCFBF7] rounded-full text-sm text-gray-950 focus:outline-none focus:border-[#5C0612]"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-black"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            id="close-search-overlay"
            onClick={onClose}
            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5C0612]"
          >
            Close Search
          </button>
        </div>
      </div>

      {/* Suggested & Recent searches blocks */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-8 text-left">
        
        {/* Suggestion autocomplete drop downs */}
        {suggestions.length > 0 && (
          <div className="space-y-2">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Auto-suggestions</span>
            <div className="bg-white rounded-xl border border-amber-100 shadow-sm overflow-hidden divide-y divide-amber-50">
              {suggestions.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSearchTrigger(sug)}
                  className="w-full text-left px-4 py-2.5 text-xs text-gray-800 hover:bg-amber-50/40 transition flex items-center justify-between"
                >
                  <span className="truncate">{sug}</span>
                  <ArrowRight className="w-3 h-3 text-[#5C0612]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Query Empty - show recent searches & popular categories */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Recent Searches */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Recent Searches</span>
                {recentSearches.length > 0 && (
                  <button onClick={handleClearRecent} className="text-[10px] text-gray-400 underline uppercase tracking-wider hover:text-[#5C0612]">Clear All</button>
                )}
              </div>

              {recentSearches.length === 0 ? (
                <p className="text-xs text-gray-450 italic">No historical searches found.</p>
              ) : (
                <div className="space-y-1.5">
                  {recentSearches.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSearchTrigger(s)}
                      className="flex items-center space-x-2.5 text-xs text-gray-700 bg-white p-2.5 rounded-lg border border-amber-100/50 w-full hover:bg-amber-50/20 transition text-left"
                    >
                      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate font-semibold">{s}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Popular local tabs shortcut */}
            <div className="space-y-3">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Trending Shaadi Searches</span>
              <div className="flex flex-wrap gap-2">
                {[
                  'Banquet', 'Photographer', 'Nikah Kit', 'Puja Ceremony Kit', 'Dry-Fruit Hamper', 'Mehendi Artist'
                ].map((trend) => (
                  <button
                    key={trend}
                    onClick={() => handleSearchTrigger(trend)}
                    className="bg-white hover:bg-amber-50 text-xs px-3.5 py-2 rounded-lg border border-amber-200/50 text-gray-700 font-semibold transition"
                  >
                    🔍 {trend}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Query Active - matches list display */}
        {query && (
          <div className="space-y-6">
            
            {/* Category selection tabs inside search dashboard */}
            <div className="flex space-x-2 border-b border-amber-100 pb-3">
              {[
                { val: 'all', lbl: `All Matches (${totalResultsCount})` },
                { val: 'vendors', lbl: `Vendors (${results.vendors.length})` },
                { val: 'products', lbl: `Products (${results.products.length})` },
                { val: 'collections', lbl: `Collections (${results.collections.length})` }
              ].map((tab) => (
                <button
                  key={tab.val}
                  onClick={() => setActiveTab(tab.val as any)}
                  className={`text-xs px-3 py-1.5 rounded-full font-bold border transition ${
                    activeTab === tab.val
                      ? 'bg-[#5C0612] text-white border-transparent'
                      : 'bg-white text-gray-500 hover:text-black border-amber-100'
                  }`}
                >
                  {tab.lbl}
                </button>
              ))}
            </div>

            {/* Search results catalog arrays */}
            <div className="space-y-8">
              
              {/* Vendors Segment */}
              {(activeTab === 'all' || activeTab === 'vendors') && results.vendors.length > 0 && (
                <div className="space-y-3">
                  <span className="text-[11px] text-gray-400 uppercase tracking-widest font-black block">Matching Wedding Vendors</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.vendors.map((v) => (
                      <div
                        key={v.id}
                        onClick={() => {
                          onClose();
                          onNavigate('vendor-detail', { id: v.id });
                        }}
                        className="bg-white border border-amber-200/40 p-4 rounded-xl flex items-center space-x-4 cursor-pointer hover:border-amber-400 transition"
                      >
                        <img src={v.image} alt={v.name} className="w-16 h-16 rounded object-cover border border-amber-100 shrink-0" />
                        <div className="text-left min-w-0 flex-1">
                          <span className="text-[9px] bg-amber-100 text-[#5C0612] font-black uppercase px-2 py-0.5 rounded tracking-wider">{v.category}</span>
                          <h5 className="font-serif-wedding font-bold text-sm text-[#5C0612] truncate mt-1">{v.name}</h5>
                          <span className="text-[10px] text-gray-400 font-semibold">{v.district} District • {v.startingPrice} starting</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Products Segment */}
              {(activeTab === 'all' || activeTab === 'products') && results.products.length > 0 && (
                <div className="space-y-3">
                  <span className="text-[11px] text-gray-400 uppercase tracking-widest font-black block">Matching Rituals & Gifts</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.products.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          onClose();
                          onNavigate('product-detail', { id: p.id });
                        }}
                        className="bg-white border border-amber-200/40 p-4 rounded-xl flex items-center space-x-4 cursor-pointer hover:border-amber-400 transition"
                      >
                        <img src={p.image} alt={p.title} className="w-16 h-16 rounded object-cover border border-amber-100 shrink-0" />
                        <div className="text-left min-w-0 flex-1">
                          <span className="text-[9px] bg-neutral-100 text-gray-500 font-extrabold uppercase px-2 py-0.5 rounded tracking-wider">{p.category}</span>
                          <h5 className="font-serif-wedding font-bold text-sm text-[#5C0612] truncate mt-1">{p.title}</h5>
                          <span className="text-[10px] font-black text-gray-900">₹{p.price.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Collections Segment */}
              {(activeTab === 'all' || activeTab === 'collections') && results.collections.length > 0 && (
                <div className="space-y-3">
                  <span className="text-[11px] text-gray-400 uppercase tracking-widest font-black block">Matching Curated Bundles</span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {results.collections.map((col) => (
                      <div
                        key={col.id}
                        onClick={() => {
                          onClose();
                          onNavigate('collections');
                        }}
                        className="bg-white border border-amber-200/40 p-4 rounded-xl flex items-center space-x-4 cursor-pointer hover:border-amber-400 transition"
                      >
                        <img src={col.image} alt={col.title} className="w-16 h-16 rounded object-cover border border-amber-100 shrink-0" />
                        <div className="text-left min-w-0 flex-1">
                          <span className="text-[9px] bg-amber-400 text-[#5C0612] font-black uppercase px-2 py-0.5 rounded tracking-wider">{col.category} Kit</span>
                          <h5 className="font-serif-wedding font-bold text-sm text-[#5C0612] truncate mt-1">{col.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No matches fallback */}
              {totalResultsCount === 0 && (
                <div className="bg-[#FCFBF7] border border-dashed border-amber-200 rounded-xl p-12 text-center">
                  <span className="font-serif-wedding font-bold text-[#5C0612] text-lg block">No Results Found</span>
                  <p className="text-xs text-gray-500">None of our currently hosted vendors or items inside Gaya & Nawada match your query phrase.</p>
                </div>
              )}

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
