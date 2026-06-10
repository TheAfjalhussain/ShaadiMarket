import React, { useState } from 'react';
import { Search, MapPin, Sparkles, Star, ShieldCheck, Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { 
  VENDORS, 
  SERVICES, 
  COLLECTIONS, 
  REAL_WEDDINGS, 
  TESTIMONIALS, 
  Vendor 
} from '../data/mockData';

interface HomeViewProps {
  onNavigate: (page: string, params?: any) => void;
  onSearch: (category: string, district: string) => void;
  savedVendorIds: string[];
  onToggleSaveVendor: (id: string) => void;
}

export default function HomeView({
  onNavigate,
  onSearch,
  savedVendorIds,
  onToggleSaveVendor
}: HomeViewProps) {
  const [searchCategory, setSearchCategory] = useState('');
  const [searchDistrict, setSearchDistrict] = useState('');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchCategory, searchDistrict);
  };

  // Get featured vendors (verified first or top rating)
  const featuredVendors = VENDORS.filter(v => v.verified).slice(0, 4);

  return (
    <div id="home-view-container" className="space-y-16 pb-12">
      {/* 1. Luxurious Hero Section */}
      <section id="hero-banner" className="relative h-[620px] lg:h-[680px] flex items-center justify-center overflow-hidden">
        {/* Background Image with elegant overlay */}
        <div className="absolute inset-0 bg-neutral-900">
          <img 
            src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1600" 
            alt="Royal Indian Wedding Canopy" 
            className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-90 saturate-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#5C0612]/90 via-black/40 to-black/30"></div>
          {/* Subtle gold grid overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1.2px,transparent_1.2px)] [background-size:24px_24px]"></div>
        </div>

        {/* Hero Content container */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-300/30 text-amber-200 text-xs tracking-widest uppercase font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span>Indian Wedding Market</span>
          </motion.div>

          <div className="space-y-4 max-w-3xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 1 }}
              className="text-4xl sm:text-5xl md:text-6.5xl font-serif-wedding text-white font-black leading-tight tracking-wide"
            >
              Exquisite Weddings in <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                Gaya & Nawada
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-200 text-sm sm:text-base md:text-lg max-w-xl mx-auto font-medium"
            >
              Discover and book verified banquet lawns, top-tier caterers, bridal makeup artists, and traditional cinematic photographers near you.
            </motion.p>
          </div>

          {/* Luxury Search Engine Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl md:rounded-full p-4 md:p-3 shadow-[0_20px_50px_rgba(92,6,18,0.25)] border border-amber-200/40"
          >
            <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-3 md:gap-2">
              
              {/* Category Search Selector */}
              <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-amber-100">
                <Sparkles className="text-amber-500 w-5 h-5 mr-3 shrink-0" />
                <div className="w-full text-left">
                  <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-bold">What are you planning?</label>
                  <select
                    id="hero-select-category"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-900 border-none outline-none font-semibold focus:ring-0 cursor-pointer pt-0.5"
                  >
                    <option value="">Choose Wedding Service...</option>
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.name}>{srv.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* District Area Selector */}
              <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-amber-100">
                <MapPin className="text-amber-500 w-5 h-5 mr-3 shrink-0" />
                <div className="w-full text-left">
                  <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-bold">Select District</label>
                  <select
                    id="hero-select-district"
                    value={searchDistrict}
                    onChange={(e) => setSearchDistrict(e.target.value)}
                    className="w-full bg-transparent text-sm text-gray-900 border-none outline-none font-semibold focus:ring-0 cursor-pointer pt-0.5"
                  >
                    <option value="">All Services Areas</option>
                    <option value="Gaya">Gaya (Including Bodhgaya)</option>
                    <option value="Nawada">Nawada District</option>
                  </select>
                </div>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                id="hero-search-submit"
                className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-8 py-4 md:py-3.5 rounded-xl md:rounded-full font-bold text-sm tracking-widest uppercase transition-all shadow-md hover:scale-[1.02] flex items-center justify-center space-x-2 shrink-0 border border-amber-400/20 cursor-pointer"
              >
                <Search className="w-4 h-4 text-amber-400" />
                <span>Search Bazaar</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Browse By Category Grid */}
      <section id="categories-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase tracking-[0.25em] font-black text-[#D4AF37] block">Elegant Wedding Solutions</span>
          <h3 className="text-3xl md:text-4xl font-serif-wedding font-bold text-[#5C0612]">Browse Services By Category</h3>
          <div className="w-24 h-0.5 bg-[#D4AF37] mx-auto opacity-70"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={srv.id}
              id={`category-card-${srv.id}`}
              onClick={() => {
                onSearch(srv.name, '');
                onNavigate('vendors');
              }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl shadow-sm border border-amber-100/50 overflow-hidden cursor-pointer group shadow-[#5c0612]/5"
            >
              <div className="h-36 md:h-44 relative overflow-hidden">
                <img 
                  src={srv.image} 
                  alt={srv.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 text-white">
                  <h4 className="text-base font-serif-wedding font-bold tracking-wide">{srv.name}</h4>
                  <p className="text-[10px] text-amber-400 font-semibold uppercase tracking-wider">{srv.count} Premium Vendors</p>
                </div>
              </div>
              <div className="p-3 text-left">
                <p className="text-xs text-gray-500 line-clamp-2">{srv.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Featured Verified Wedding Vendors List */}
      <section id="featured-vendors-section" className="bg-[#F7F4EB] py-14 border-y border-amber-100/60 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
            <div className="text-left space-y-2">
              <span className="text-xs uppercase tracking-widest font-black text-[#5C0612] block">Handpicked & Supervised</span>
              <h3 className="text-3xl md:text-4xl font-serif-wedding font-bold text-[#5C0612]">Featured Premium Vendors</h3>
              <p className="text-sm text-gray-600 max-w-lg">
                Vetted local experts of Gaya & Nawada committed to flawless wedding execution with certified pricing catalogs.
              </p>
            </div>
            <button
              id="view-all-vendors-btn"
              onClick={() => onNavigate('vendors')}
              className="flex items-center space-x-2 text-sm font-bold text-[#5C0612] hover:text-amber-800 transition-colors border-b-2 border-amber-400 py-1"
            >
              <span>Explore All Verified Vendors ({VENDORS.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {featuredVendors.map((vendor) => {
              const isSaved = savedVendorIds.includes(vendor.id);
              return (
                <div
                  key={vendor.id}
                  id={`featured-vendor-card-${vendor.id}`}
                  className="bg-[#FCFBF7] rounded-xl border border-amber-200/40 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden relative flex flex-col h-full group"
                >
                  {/* Image Holder */}
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={vendor.image} 
                      alt={vendor.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#5C0612] text-amber-300 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                      {vendor.category}
                    </div>
                    {/* Verified Star Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[#5C0612] px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center space-x-1.5 shadow-md">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                      <span>{vendor.rating}</span>
                    </div>

                    {/* Bookmark Toggle */}
                    <button
                      id={`save-btn-featured-${vendor.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSaveVendor(vendor.id);
                      }}
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center hover:bg-white hover:text-[#5C0612] transition-colors focus:outline-none shadow-md"
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-600 text-red-600' : 'text-gray-600'}`} />
                    </button>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-amber-500" />
                        <span>{vendor.district} District</span>
                      </div>
                      <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612] line-clamp-1 group-hover:text-amber-800 transition-colors">
                        {vendor.name}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2">{vendor.description}</p>
                    </div>

                    <div className="pt-3 border-t border-amber-200/20 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest font-bold text-gray-400 block h-3">Starting Package</span>
                        <span className="text-base text-[#5C0612] font-black">{vendor.startingPrice}</span>
                      </div>
                      <button
                        id={`view-details-${vendor.id}`}
                        onClick={() => onNavigate('vendor-detail', { id: vendor.id })}
                        className="bg-[#D4AF37] hover:bg-[#C59B27] text-[#5C0612] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-all flex items-center space-x-1"
                      >
                        <span>View Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Curated Wedding Collections Bundles Card */}
      <section id="wedding-collections-home" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase tracking-[0.25em] font-black text-[#D4AF37] block">One-Stop Marriage Packs</span>
          <h3 className="text-3xl md:text-4xl font-serif-wedding font-bold text-[#5C0612]">Explore Curated Collections</h3>
          <div className="w-24 h-0.5 bg-[#D4AF37] mx-auto opacity-70"></div>
          <p className="text-sm text-gray-600 max-w-md mx-auto pt-1">
            Complete ceremony bundles curated with rich ritual essentials & gorgeous return gifts. Take away the stress of planning!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COLLECTIONS.map((col) => (
            <div
              key={col.id}
              id={`collection-bundle-card-${col.id}`}
              className="bg-white rounded-2xl border border-amber-200/30 overflow-hidden shadow-md flex flex-col justify-between group h-full hover:shadow-xl transition-all"
            >
              <div className="h-56 relative overflow-hidden">
                <img 
                  src={col.image} 
                  alt={col.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block bg-amber-400 text-xs text-[#5C0612] font-semibold px-2.5 py-0.5 rounded-full mb-1">
                    {col.category} Wedding Kit
                  </span>
                  <h4 className="text-xl font-serif-wedding font-bold text-white tracking-wide">{col.title}</h4>
                </div>
              </div>
              <div className="p-5 text-left flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-gray-600 leading-relaxed">{col.description}</p>
                <div className="pt-4 border-t border-amber-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold block">Complete Bundle from</span>
                    <span className="text-lg font-black text-[#5C0612]">{col.startingPrice}</span>
                  </div>
                  <button
                    id={`view-col-btn-${col.id}`}
                    onClick={() => onNavigate('collections')}
                    className="border border-[#5C0612] text-[#5C0612] hover:bg-[#5C0612] hover:text-white px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all"
                  >
                    <span>View Collection</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Event Inspiration & Real Weddings in Bihar */}
      <section id="real-weddings-inspiration" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs uppercase tracking-[0.25em] font-black text-[#D4AF37] block">Glimpse of Local Splendour</span>
          <h3 className="text-3xl md:text-4xl font-serif-wedding font-bold text-[#5C0612]">Real Weddings & Inspiration</h3>
          <div className="w-24 h-0.5 bg-[#D4AF37] mx-auto opacity-70"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REAL_WEDDINGS.map((wedding) => (
            <div
              key={wedding.id}
              className="bg-white rounded-xl overflow-hidden border border-amber-200/20 shadow-sm flex flex-col md:flex-row shadow-[#5c0612]/3"
            >
              <div className="md:w-1/2 h-56 md:h-auto relative">
                <img 
                  src={wedding.image} 
                  alt={wedding.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded flex items-center space-x-1 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-[#5C0612]" />
                  <span className="text-xs font-serif-wedding font-bold text-[#5C0612]">{wedding.location}, Bihar</span>
                </div>
              </div>
              <div className="md:w-1/2 p-5 text-left flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <h4 className="text-lg font-serif-wedding font-bold text-[#5C0612]">{wedding.title}</h4>
                  <p className="text-xs text-gray-500 italic">“{wedding.description}”</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Local Vendors Featured</span>
                  <div className="flex flex-wrap gap-1.5">
                    {wedding.vendorsUsed.map((vendorName, idx) => (
                      <span 
                        key={idx} 
                        className="bg-amber-50 text-[#5C0612] text-[10px] font-bold px-2.5 py-1 rounded border border-amber-100/50"
                      >
                        {vendorName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Elegant Testimonial Carousel */}
      <section id="testimonials-accent-section" className="bg-[#5C0612] text-white py-14 relative overflow-hidden">
        {/* Subtle decorative mandala texture in backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] opacity-5 [background-size:20px_20px]"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative text-center space-y-8 z-10">
          <span className="text-xs text-amber-400 font-black tracking-[0.3em] uppercase block">Praise From Blessed Couples</span>
          
          <div className="min-h-[180px] flex flex-col justify-center">
            <p className="text-lg sm:text-xl md:text-2xl font-serif-wedding italic font-normal text-amber-50 leading-relaxed max-w-2xl mx-auto">
              “{TESTIMONIALS[testimonialIndex].quote}”
            </p>
            <div className="mt-6 flex items-center justify-center space-x-3">
              <img 
                src={TESTIMONIALS[testimonialIndex].image} 
                alt={TESTIMONIALS[testimonialIndex].coupleName} 
                className="w-12 h-12 rounded-full border-2 border-amber-400 object-cover"
              />
              <div className="text-left">
                <h5 className="font-serif-wedding font-bold text-amber-300">{TESTIMONIALS[testimonialIndex].coupleName}</h5>
                <p className="text-xs text-amber-100/50 uppercase tracking-widest">{TESTIMONIALS[testimonialIndex].location} • {TESTIMONIALS[testimonialIndex].serviceType}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-3">
            <button
              id="prev-testimonial-btn"
              onClick={prevTestimonial}
              className="p-2 border border-amber-400/30 rounded-full hover:bg-amber-400 hover:text-[#5C0612] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              id="next-testimonial-btn"
              onClick={nextTestimonial}
              className="p-2 border border-amber-400/30 rounded-full hover:bg-amber-400 hover:text-[#5C0612] transition-all cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Why Choose ShaadiMarket local Bihar Trust */}
      <section id="why-choose-us" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-[#FCFBF7] rounded-3xl border border-amber-200/30 p-8 md:p-12 shadow-sm text-center space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#5C0612]/5 rounded-full blur-2xl"></div>

          <div className="space-y-2 relative z-10">
            <span className="text-xs uppercase tracking-widest font-black text-amber-600">The ShaadiMarket Guarantee</span>
            <h3 className="text-3xl font-serif-wedding font-bold text-[#5C0612]">Why Local Trust Matters To Us</h3>
            <p className="text-gray-600 text-sm max-w-lg mx-auto">
              We launched specifically for Gaya and Nawada because local weddings demand precise regional knowledge, trusted local ties, and verified vendor operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="p-4 space-y-3">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-[#5C0612] mx-auto font-bold text-lg border border-amber-300/30">
                <ShieldCheck className="w-6 h-6 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">100% On-field Vetted</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                We physically visit every banquet lawn and inspect kitchens of caterers across Gaya and Nawada before listing them on our marketplace.
              </p>
            </div>

            <div className="p-4 space-y-3">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-[#5C0612] mx-auto font-bold text-lg border border-amber-300/30">
                <Star className="w-6 h-6 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">Zero Booking Markups</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Get the actual menu-rate values from vendors directly. We guarantee honest price indexes with no hidden platform charges.
              </p>
            </div>

            <div className="p-4 space-y-3">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-[#5C0612] mx-auto font-bold text-lg border border-amber-300/30">
                <Sparkles className="w-6 h-6 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">24/7 WhatsApp Sherpa</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Stuck choosing a caterer or mehendi artist? Our local advisor matches options directly in real-time on chat for your wedding date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
