import React, { useState, useMemo } from 'react';
import { Search, MapPin, Star, ShieldCheck, Heart, Filter, SlidersHorizontal, ArrowUpDown, ChevronRight, X } from 'lucide-react';
import { VENDORS, CATEGORIES, DISTRICTS, Vendor } from '../data/mockData';

interface VendorsViewProps {
  initialSearchCategory?: string;
  initialSearchDistrict?: string;
  onNavigate: (page: string, params?: any) => void;
  savedVendorIds: string[];
  onToggleSaveVendor: (id: string) => void;
}

export default function VendorsView({
  initialSearchCategory = '',
  initialSearchDistrict = '',
  onNavigate,
  savedVendorIds,
  onToggleSaveVendor
}: VendorsViewProps) {
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialSearchCategory);
  const [selectedDistrict, setSelectedDistrict] = useState(initialSearchDistrict);
  const [selectedRating, setSelectedRating] = useState('all');
  const [budgetLimit, setBudgetLimit] = useState<number>(300000);
  const [sortBy, setSortBy] = useState('popular');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Parse Starting Price numerical value for budget slider comparison
  const parsePrice = (priceStr: string): number => {
    // strip out characters except digits
    const cleaned = priceStr.replace(/[^0-9]/g, '');
    return parseInt(cleaned, 10) || 0;
  };

  // Filter & Sort Logic combined dynamically
  const filteredVendors = useMemo(() => {
    return VENDORS.filter((vendor) => {
      // 1. Search text filter
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.category.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Category filter
      const matchesCategory = !selectedCategory || vendor.category === selectedCategory;

      // 3. District filter (District field in vendor could be 'Gaya', 'Nawada', 'Both')
      const matchesDistrict = !selectedDistrict || 
        vendor.district === selectedDistrict || 
        vendor.district === 'Both';

      // 4. Rating filter
      const matchesRating = selectedRating === 'all' ||
        (selectedRating === '4.8' && vendor.rating >= 4.8) ||
        (selectedRating === '4.5' && vendor.rating >= 4.5);

      // 5. Budget filter max limit
      const matchesBudget = parsePrice(vendor.startingPrice) <= budgetLimit;

      // 6. Verified list filter
      const matchesVerified = !verifiedOnly || vendor.verified;

      return matchesSearch && matchesCategory && matchesDistrict && matchesRating && matchesBudget && matchesVerified;
    }).sort((a, b) => {
      // Sort logic
      if (sortBy === 'popular') return b.rating - a.rating;
      if (sortBy === 'price-low') return parsePrice(a.startingPrice) - parsePrice(b.startingPrice);
      if (sortBy === 'price-high') return parsePrice(b.startingPrice) - parsePrice(a.startingPrice);
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedDistrict, selectedRating, budgetLimit, sortBy, verifiedOnly]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedDistrict('');
    setSelectedRating('all');
    setBudgetLimit(300000);
    setVerifiedOnly(false);
  };

  return (
    <div id="vendors-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8">
      
      {/* Editorial Breadcrumb Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-amber-200/20 pb-6 gap-3">
        <div className="text-left">
          <div className="flex items-center space-x-1.5 text-xs text-amber-800 font-bold uppercase tracking-wider mb-2">
            <span>Bazaar Home</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-500 font-semibold">Gaya & Nawada Vendor Directory</span>
          </div>
          <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612]">Wedding Vendors Marketplace</h2>
          <p className="text-xs text-gray-500 pt-0.5 font-medium">Showing {filteredVendors.length} luxury wedding operators available inside your chosen zones.</p>
        </div>

        {/* Global actions like text search bar */}
        <div className="w-full md:w-auto flex items-center space-x-3">
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="w-4 h-4 text-gray-400" />
            </span>
            <input
              type="text"
              id="vendor-query-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by vendor name..."
              className="w-full pl-9 pr-4 py-2 border border-amber-200/50 bg-white rounded-full text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#5C0612] focus:border-transparent tracking-wide"
            />
          </div>

          <button
            id="mobile-filter-drawer-toggle"
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center space-x-1.5 px-3 py-2 border border-amber-200 bg-white rounded-lg text-xs font-bold text-[#5C0612]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        
        {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
        <aside id="desktop-filters-sidebar" className="hidden md:block w-72 shrink-0 space-y-6 text-left">
          <div className="bg-white rounded-2xl border border-amber-200/35 p-5 space-y-6 shadow-sm shadow-[#5c0612]/3">
            
            <div className="flex items-center justify-between border-b border-amber-100 pb-3">
              <span className="font-serif-wedding font-black text-[#5C0612] text-lg flex items-center">
                <SlidersHorizontal className="w-4 h-4 mr-2 text-[#D4AF37]" /> Filter Directory
              </span>
              <button
                id="clear-filters-btn"
                onClick={clearAllFilters}
                className="text-[10px] text-gray-400 hover:text-[#5C0612] font-semibold uppercase tracking-wider"
              >
                Clear All
              </button>
            </div>

            {/* Filter Category */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest h-5">Service Category</label>
              <select
                id="filter-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-amber-100 bg-[#FCFBF7] text-gray-800 focus:outline-none focus:border-[#5C0612]"
              >
                <option value="">All Services</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Filter District Area */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest h-5">Local Service Area</label>
              <select
                id="filter-district-select"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-amber-100 bg-[#FCFBF7] text-gray-800 focus:outline-none focus:border-[#5C0612]"
              >
                <option value="">All Gaya & Nawada</option>
                <option value="Gaya">Gaya (Bodhgaya)</option>
                <option value="Nawada">Nawada</option>
              </select>
            </div>

            {/* Filter Budget Range */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-gray-700 uppercase tracking-widest">Max Budget</label>
                <span className="font-bold text-[#5C0612]">₹{budgetLimit.toLocaleString()}</span>
              </div>
              <input
                type="range"
                id="filter-budget-slider"
                min="500"
                max="300000"
                step="5000"
                value={budgetLimit}
                onChange={(e) => setBudgetLimit(Number(e.target.value))}
                className="w-full accent-[#5C0612] cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-gray-400 font-semibold">
                <span>₹500</span>
                <span>₹3L+</span>
              </div>
            </div>

            {/* Filter Minimum Rating */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest h-5">Review Rating</label>
              <div className="space-y-1.5">
                {[
                  { value: 'all', label: 'All Ratings' },
                  { value: '4.8', label: '⭐ Premium (4.8+ rating)' },
                  { value: '4.5', label: '⭐ Excellent (4.5+ rating)' }
                ].map((rat) => (
                  <label key={rat.value} className="flex items-center space-x-2 text-xs text-gray-600 cursor-pointer hover:text-black">
                    <input
                      type="radio"
                      name="rating-radio"
                      id={`rating-radio-${rat.value}`}
                      checked={selectedRating === rat.value}
                      onChange={() => setSelectedRating(rat.value)}
                      className="accent-[#5C0612]"
                    />
                    <span>{rat.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Verified badge only */}
            <div className="pt-4 border-t border-amber-100">
              <label className="flex items-center space-x-2.5 text-xs text-gray-800 font-bold cursor-pointer group">
                <input
                  type="checkbox"
                  id="filter-verified-check"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded accent-[#5C0612] w-4 h-4"
                />
                <span className="group-hover:text-[#5C0612] transition-colors flex items-center">
                  <ShieldCheck className="w-4 h-4 text-green-600 mr-1" /> Verified Vendors Only
                </span>
              </label>
            </div>

          </div>
        </aside>

        {/* ================= CENTRAL VENDOR CATALOG LIST ================= */}
        <div className="flex-1 space-y-6">
          
          {/* Sorting and Summary info header */}
          <div className="bg-white rounded-xl border border-amber-200/20 p-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
            <span className="text-gray-500 font-semibold">Showing {filteredVendors.length} matching result(s)</span>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 font-bold flex items-center">
                <ArrowUpDown className="w-3.5 h-3.5 mr-1" /> Sort By:
              </span>
              <select
                id="vendor-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="p-1 border border-amber-100 rounded bg-[#FCFBF7] text-gray-700 outline-none text-xs focus:border-[#5C0612]"
              >
                <option value="popular">Best Rating</option>
                <option value="price-low">Budget: Low to High</option>
                <option value="price-high">Budget: High to Low</option>
              </select>
            </div>
          </div>

          {/* Vendors Empty State */}
          {filteredVendors.length === 0 && (
            <div id="no-vendors-fallback" className="bg-[#FCFBF7] border border-dashed border-amber-200 rounded-3xl p-12 text-center space-y-4">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mx-auto border border-amber-200/50">
                <SlidersHorizontal className="w-6 h-6 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-bold text-xl text-[#5C0612]">No Wedding Vendors Found</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No vendors currently match your exact filter configuration or search query inside Gaya and Nawada. Try removing some filters or updating your price range.
              </p>
              <button
                id="reset-filters-empty-btn"
                onClick={clearAllFilters}
                className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 text-xs px-6 py-2.5 rounded-full font-bold uppercase transition shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Vendors Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor) => {
              const isSaved = savedVendorIds.includes(vendor.id);
              return (
                <div
                  key={vendor.id}
                  id={`vendor-card-${vendor.id}`}
                  className="bg-white rounded-2xl border border-amber-200/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-full relative"
                >
                  {/* Card head visual */}
                  <div className="h-48 relative overflow-hidden bg-neutral-100">
                    <img 
                      src={vendor.image} 
                      alt={vendor.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#5C0612]/90 backdrop-blur-sm text-amber-300 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                      {vendor.category}
                    </div>

                    {vendor.verified && (
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md text-[#5C0612] px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center space-x-1 shadow-sm">
                        <ShieldCheck className="w-3.5 h-3.5 text-green-600 fill-green-100" />
                        <span className="uppercase text-[9px] tracking-wider text-green-800">Verified</span>
                      </div>
                    )}

                    <button
                      id={`save-btn-catalog-${vendor.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveVendor(vendor.id);
                      }}
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center hover:bg-white hover:text-red-600 transition-colors focus:outline-none shadow-md"
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-600 text-red-600' : 'text-gray-600'}`} />
                    </button>
                  </div>

                  {/* Context area */}
                  <div className="p-4 flex-1 flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center space-x-1 text-xs text-gray-500 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-amber-500" />
                          <span>{vendor.district} District</span>
                        </span>
                        <div className="flex items-center space-x-1 text-xs font-bold text-amber-600">
                          <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-500" />
                          <span>{vendor.rating} ({vendor.reviewsCount})</span>
                        </div>
                      </div>

                      <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612] line-clamp-1 group-hover:text-amber-800 transition-colors">
                        {vendor.name}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{vendor.description}</p>
                      
                      <div className="flex flex-wrap gap-2 pt-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <span className="bg-neutral-50 px-2 py-0.5 rounded border border-neutral-100">Exp: {vendor.experience}</span>
                        <span className="bg-neutral-50 px-2 py-0.5 rounded border border-neutral-100 line-clamp-1 max-w-[200px]" title={vendor.serviceArea}>
                          Serves: {vendor.serviceArea}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-amber-100/60 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold block">Starting Deal</span>
                        <span className="text-md font-black text-[#5C0612]">{vendor.startingPrice}</span>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        <button
                          id={`enquire-btn-catalog-${vendor.id}`}
                          onClick={() => onNavigate('vendor-detail', { id: vendor.id, showForm: true })}
                          className="border border-[#5C0612] text-[#5C0612] hover:bg-amber-50 text-[11px] px-3 py-1.5 rounded-lg font-bold uppercase transition"
                        >
                          Enquire
                        </button>
                        <button
                          id={`view-btn-catalog-${vendor.id}`}
                          onClick={() => onNavigate('vendor-detail', { id: vendor.id })}
                          className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 text-[11px] px-3 py-1.5 rounded-lg font-bold uppercase transition"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* ================= MOBILE FILTERS BACKDROP DRAWER ================= */}
      {mobileFiltersOpen && (
        <div id="mobile-filter-drawer-bg" className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex justify-end">
          <div className="w-80 bg-white h-full overflow-y-auto p-5 text-left flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-amber-100 pb-3">
                <span className="font-serif-wedding font-black text-[#5C0612] text-lg flex items-center">
                  <Filter className="w-4 h-4 mr-2 text-[#D4AF37]" /> Filters
                </span>
                <button
                  id="mobile-close-filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 rounded-full hover:bg-neutral-100"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Service Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest">Service Category</label>
                <select
                  id="mobile-select-category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-amber-100 bg-[#FCFBF7] text-gray-800 outline-none"
                >
                  <option value="">All Services</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* District Select */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest">District</label>
                <select
                  id="mobile-select-district"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-amber-100 bg-[#FCFBF7] text-gray-800 outline-none"
                >
                  <option value="">All Gaya & Nawada</option>
                  <option value="Gaya">Gaya (Bodhgaya)</option>
                  <option value="Nawada">Nawada</option>
                </select>
              </div>

              {/* Budget slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold text-gray-700 uppercase tracking-widest">Max Budget</label>
                  <span className="font-bold text-[#5C0612]">₹{budgetLimit.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  id="mobile-budget-slider"
                  min="500"
                  max="300000"
                  step="5000"
                  value={budgetLimit}
                  onChange={(e) => setBudgetLimit(Number(e.target.value))}
                  className="w-full accent-[#5C0612] cursor-pointer"
                />
              </div>

              {/* Rating selection */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest">Minimum Rating</label>
                <div className="space-y-1.5">
                  {['all', '4.8', '4.5'].map((v) => (
                    <label key={v} className="flex items-center space-x-2 text-xs text-gray-600 cursor-pointer">
                      <input
                        type="radio"
                        id={`mob-rating-${v}`}
                        name="mob-rating-group"
                        checked={selectedRating === v}
                        onChange={() => setSelectedRating(v)}
                        className="accent-[#5C0612]"
                      />
                      <span>{v === 'all' ? 'All Ratings' : `⭐ ${v}+ Rating`}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Verified checkpoint */}
              <div>
                <label className="flex items-center space-x-2 text-xs text-gray-800 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    id="mobile-verified-only"
                    checked={verifiedOnly}
                    onChange={(e) => setVerifiedOnly(e.target.checked)}
                    className="rounded accent-[#5C0612]"
                  />
                  <span>Verified Vendors Only</span>
                </label>
              </div>
            </div>

            <div className="pt-6 border-t border-amber-100 flex gap-3 h-16">
              <button
                id="mobile-clear-btn"
                onClick={() => {
                  clearAllFilters();
                  setMobileFiltersOpen(false);
                }}
                className="flex-1 border border-gray-300 py-2.5 rounded-lg text-xs font-bold uppercase text-gray-800"
              >
                Clear
              </button>
              <button
                id="mobile-apply-btn"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 bg-[#5C0612] py-2.5 text-white rounded-lg text-xs font-bold uppercase"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
