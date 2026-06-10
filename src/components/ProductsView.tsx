import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Heart, Filter, Star, Sliders, ChevronDown } from 'lucide-react';
import { PRODUCTS, Product } from '../data/mockData';

interface ProductsViewProps {
  onNavigate: (page: string, params?: any) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
  wishlistProductIds: string[];
  onToggleWishlistProduct: (id: string) => void;
}

export default function ProductsView({
  onNavigate,
  onAddToCart,
  wishlistProductIds,
  onToggleWishlistProduct
}: ProductsViewProps) {
  // Filtering & Sorting State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedWeddingType, setSelectedWeddingType] = useState('all');
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [sortBy, setSortBy] = useState('popular');

  const categories = useMemo(() => {
    return Array.from(new Set(PRODUCTS.map(p => p.category)));
  }, []);

  // Filter products matching criteria
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((prod) => {
      const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = !selectedCategory || prod.category === selectedCategory;

      const matchesWeddingType = selectedWeddingType === 'all' || 
        prod.weddingType === selectedWeddingType || 
        prod.weddingType === 'General';

      const matchesPrice = prod.price <= maxPrice;

      return matchesSearch && matchesCategory && matchesWeddingType && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.rating - a.rating;
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedWeddingType, maxPrice, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, prod: Product) => {
    e.stopPropagation();
    onAddToCart(prod, 1, prod.variants?.[0] || undefined);
    alert(`Added "${prod.title}" to your wedding products cart!`);
  };

  const handleWishlistToggle = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onToggleWishlistProduct(id);
  };

  return (
    <div id="products-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Visual Title Header */}
      <div className="space-y-2 border-b border-amber-200/20 pb-6 text-left">
        <span className="text-xs uppercase tracking-[0.25em] font-black text-amber-600 block">Wedding Gifting & Ceremony Essentials</span>
        <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          Nikah Kits, Puja Kits & Gift Hampers
        </h2>
        <p className="text-xs text-gray-500 max-w-2xl font-medium">
          Durable ceremonial boxes, custom invitation suites, and Tilkut return gift pouches prepared fresh by local Gaya & Nawada wedding specialists.
        </p>
      </div>

      {/* Filter and Content Panel */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left filter widget column */}
        <div className="w-full lg:w-64 shrink-0 bg-white rounded-2xl border border-amber-200/35 p-5 space-y-6 h-fit shadow-sm">
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <span className="font-serif-wedding font-black text-[#5C0612] text-md flex items-center">
              <Sliders className="w-4 h-4 mr-2 text-[#D4AF37]" /> Shopping Filters
            </span>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('');
                setSelectedWeddingType('all');
                setMaxPrice(6000);
              }}
              className="text-[10px] text-gray-400 hover:text-[#5C0612] font-semibold uppercase tracking-wider"
            >
              Clear
            </button>
          </div>

          {/* Text Search inside side widget */}
          <div className="space-y-1">
            <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest">Search Gifts/Kits</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="w-3.5 h-3.5 text-gray-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ex. Nikah Kit, Puja..."
                className="w-full pl-8 pr-3 py-2 border border-amber-100 rounded-lg text-xs bg-[#FCFBF7] text-gray-955 focus:outline-none focus:border-[#5C0612]"
              />
            </div>
          </div>

          {/* Category Section */}
          <div className="space-y-1.5">
            <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest">Product Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-xs p-2.5 rounded-lg border border-amber-100 bg-[#FCFBF7] text-gray-800 outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Wedding type filter (Hindu / Muslim / General) */}
          <div className="space-y-1.5">
            <label className="block text-[10px] text-gray-500 font-bold uppercase tracking-widest">Wedding Ritual Style</label>
            <div className="space-y-2 text-xs">
              {[
                { val: 'all', lbl: 'All Traditions' },
                { val: 'Hindu', lbl: 'Hindu Ceremony Kits' },
                { val: 'Muslim', lbl: 'Muslim Nikah Supplies' }
              ].map((type) => (
                <label key={type.val} className="flex items-center space-x-2 text-gray-700 cursor-pointer hover:text-[#5C0612]">
                  <input
                    type="radio"
                    name="wedding-type-radio"
                    checked={selectedWeddingType === type.val}
                    onChange={() => setSelectedWeddingType(type.val)}
                    className="accent-[#5C0612]"
                  />
                  <span>{type.lbl}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Cap Slide */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-baseline text-[10px] text-gray-500 font-bold uppercase tracking-widest">
              <span>Maximum Price</span>
              <span className="text-[#5C0612] font-black text-xs">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#5C0612] cursor-pointer"
            />
          </div>

        </div>

        {/* Right product catalog segment */}
        <div className="flex-1 space-y-6">
          
          {/* Sorting panel */}
          <div className="bg-white rounded-xl border border-amber-200/20 p-3 flex flex-col sm:flex-row justify-between items-center text-xs gap-3">
            <span className="text-gray-500 font-semibold">Showing {filteredProducts.length} items in Gaya & Nawada storage</span>
            
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 font-semibold">Sort Cards:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="p-1 border border-amber-100 rounded bg-[#FCFBF7] text-gray-700 outline-none focus:border-[#5C0612] cursor-pointer"
              >
                <option value="popular">Best Quality/Rating</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Empty state fallback */}
          {filteredProducts.length === 0 && (
            <div className="bg-[#FCFBF7] border border-dashed border-amber-200 rounded-2xl p-12 text-center space-y-3">
              <span className="text-lg font-serif-wedding font-bold text-[#5C0612] block">No Products Found</span>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">None of our currently listed wedding gift hampers, puja or nikah packages match your chosen filters.</p>
            </div>
          )}

          {/* Products Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((prod) => {
              const isWishlisted = wishlistProductIds.includes(prod.id);
              return (
                <div
                  key={prod.id}
                  id={`product-card-${prod.id}`}
                  onClick={() => onNavigate('product-detail', { id: prod.id })}
                  className="bg-white rounded-xl border border-amber-200/30 overflow-hidden shadow-sm flex flex-col justify-between group cursor-pointer hover:shadow-md transition duration-300"
                >
                  <div className="h-52 relative overflow-hidden bg-neutral-100">
                    <img 
                      src={prod.image} 
                      alt={prod.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    {/* Tradition Badge */}
                    {prod.weddingType && prod.weddingType !== 'General' && (
                      <span className="absolute top-3 left-3 bg-[#5C0612] text-amber-300 text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                        {prod.weddingType} Style
                      </span>
                    )}

                    {/* Wishlist toggle */}
                    <button
                      id={`wishlist-btn-${prod.id}`}
                      onClick={(e) => handleWishlistToggle(e, prod.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-gray-500 hover:text-red-500 flex items-center justify-center focus:outline-none shadow shadow-black/10"
                    >
                      <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">{prod.category}</span>
                      <h4 className="font-serif-wedding font-bold text-base text-[#5C0612] line-clamp-1 group-hover:text-amber-800 transition">
                        {prod.title}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{prod.description}</p>
                      
                      <div className="flex items-center space-x-1.5 pt-1 text-xs text-amber-600 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-500" />
                        <span>{prod.rating} ({prod.reviewsCount} verified purchases)</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-amber-100 flex items-center justify-between">
                      <div className="text-left font-black text-lg text-gray-950">
                        ₹{prod.price.toLocaleString()}
                      </div>

                      <button
                        id={`quick-add-${prod.id}`}
                        onClick={(e) => handleQuickAdd(e, prod)}
                        className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 rounded-lg p-2 flex items-center space-x-1 hover:scale-[1.03] transition cursor-pointer text-xs font-bold"
                      >
                        <ShoppingCart className="w-3.5 h-3.5 text-amber-300" />
                        <span>Add To Cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
