import React, { useState } from 'react';
import { Sparkles, Star, ChevronRight, Check } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, Product } from '../data/mockData';

interface CollectionsViewProps {
  onNavigate: (page: string, params?: any) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
}

export default function CollectionsView({ onNavigate, onAddToCart }: CollectionsViewProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'Hindu' | 'Muslim' | 'Return Gifts'>('all');

  const filteredCollections = COLLECTIONS.filter((col) => {
    if (activeFilter === 'all') return true;
    return col.category === activeFilter;
  });

  const handleOrderBundleItem = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      onAddToCart(prod, 1, prod.variants?.[0] || undefined);
      alert(`Added item: "${prod.title}" to your shopping cart!`);
    }
  };

  return (
    <div id="collections-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12 text-left">
      
      {/* Editorial Title Block */}
      <div className="space-y-2 border-b border-amber-200/20 pb-6 text-left">
        <span className="text-xs uppercase tracking-[0.25em] font-black text-[#5C0612] block">Handcrafted Ceremony Assemblies</span>
        <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          Curated Wedding Collections
        </h2>
        <p className="text-xs text-gray-500 max-w-xl font-medium">
          Pre-packaged ritual groupings designed to deliver authentic Bihari family traditions smoothly, without overlooking critical ceremonial items.
        </p>
      </div>

      {/* Elegant Filter Pills bar */}
      <div className="flex items-center space-x-2 border-b border-amber-100/30 pb-4 overflow-x-auto">
        {(['all', 'Hindu', 'Muslim', 'Return Gifts'] as const).map((filter) => (
          <button
            key={filter}
            id={`filter-pill-${filter}`}
            onClick={() => setActiveFilter(filter)}
            className={`text-xs px-4 py-2 rounded-full font-bold transition whitespace-nowrap border ${
              activeFilter === filter
                ? 'border-[#5C0612] bg-[#5C0612] text-white shadow-sm'
                : 'border-amber-200/30 bg-amber-50/10 text-[#5C0612] hover:bg-amber-50/50'
            }`}
          >
            {filter === 'all' ? 'All Traditional Kits' : `${filter} Bundles`}
          </button>
        ))}
      </div>

      {/* Visual Collections Grid */}
      <div className="space-y-12">
        {filteredCollections.map((col) => (
          <div
            key={col.id}
            id={`visual-collection-${col.id}`}
            className="bg-white rounded-2xl border border-amber-200/25 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row gap-8 hover:shadow-md transition duration-300"
          >
            {/* Visual Image Banner column */}
            <div className="w-full lg:w-96 space-y-4">
              <div className="h-64 sm:h-80 rounded-xl overflow-hidden shadow relative">
                <img src={col.image} alt={col.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-amber-400 text-[#5C0612] font-black text-[10px] uppercase tracking-widest px-2.5 py-1 rounded">
                    {col.category} Essential
                  </span>
                </div>
              </div>
              
              <div className="text-left space-y-1">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-black block">Complete Set Pricing</span>
                <div className="text-2xl font-black text-[#5C0612]">{col.startingPrice}</div>
              </div>
            </div>

            {/* Bundle contents / items detail column */}
            <div className="flex-1 flex flex-col justify-between text-left space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl sm:text-2xl font-serif-wedding font-black text-[#5C0612]">
                  {col.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {col.description}
                </p>

                {/* Items contained list */}
                <div className="space-y-3">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">Included In This Ceremony Pack</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {col.products.map((pId) => {
                      const pObj = PRODUCTS.find((p) => p.id === pId);
                      if (!pObj) return null;
                      return (
                        <div
                          key={pId}
                          onClick={() => onNavigate('product-detail', { id: pId })}
                          className="flex items-center space-x-3 p-3 bg-[#FCFBF7] rounded-xl border border-amber-100 hover:border-amber-300 transition cursor-pointer"
                        >
                          <img src={pObj.image} alt={pObj.title} className="w-12 h-12 rounded object-cover border border-amber-100 shrink-0" />
                          <div className="text-left min-w-0 flex-1">
                            <h5 className="font-semibold text-xs text-gray-800 truncate">{pObj.title}</h5>
                            <span className="text-[10px] font-black text-[#5C0612]">₹{pObj.price.toLocaleString()}</span>
                          </div>
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOrderBundleItem(pId);
                            }}
                            className="bg-amber-100 text-[#5C0612] hover:bg-[#5C0612] hover:text-white p-1.5 rounded transition"
                            title="Add item to your cart"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Booking CTA section */}
              <div className="pt-6 border-t border-amber-100/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center space-x-2 text-xs text-gray-500 font-semibold">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Free doorstep home delivery to Gaya & Nawada</span>
                </div>

                <button
                  id={`view-detailed-bundle-${col.id}`}
                  onClick={() => onNavigate('products')}
                  className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition shadow flex items-center justify-center space-x-1"
                >
                  <span>Explore Gifting Catalog</span>
                  <ChevronRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
