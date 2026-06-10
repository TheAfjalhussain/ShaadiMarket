import React, { useState } from 'react';
import { Star, ShieldCheck, Heart, ShoppingCart, Truck, RefreshCw, Send, ArrowLeft, Plus, Minus, CreditCard } from 'lucide-react';
import { Product, PRODUCTS } from '../data/mockData';

interface ProductDetailViewProps {
  productId: string;
  onNavigate: (page: string, params?: any) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
  wishlistProductIds: string[];
  onToggleWishlistProduct: (id: string) => void;
}

export default function ProductDetailView({
  productId,
  onNavigate,
  onAddToCart,
  wishlistProductIds,
  onToggleWishlistProduct
}: ProductDetailViewProps) {
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h3 className="text-2xl font-serif-wedding font-bold text-[#5C0612]">Product Not Found</h3>
        <button
          onClick={() => onNavigate('products')}
          className="bg-[#5C0612] text-white px-6 py-2 rounded-full text-xs font-bold"
        >
          Return to Bazaar Products
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(product.variants?.[0] || '');

  const isWishlisted = wishlistProductIds.includes(product.id);

  const incrementQty = () => {
    if (quantity < product.stock) {
      setQuantity((q) => q + 1);
    }
  };

  const decrementQty = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedVariant || undefined);
    alert(`Added ${quantity} unit(s) of "${product.title}" to your wedding products cart!`);
  };

  const handleBuyNow = () => {
    onAddToCart(product, quantity, selectedVariant || undefined);
    onNavigate('cart');
  };

  // Get related products in same category or general (excluding current)
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div id="product-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-16 space-y-12 text-left">
      
      {/* Return button */}
      <button
        onClick={() => onNavigate('products')}
        className="flex items-center space-x-1.5 text-xs text-[#5C0612] font-black uppercase hover:translate-x-[-2px] transition-transform border-b border-amber-600 pb-0.5"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Wedding Products catalog</span>
      </button>

      {/* Main product core summary panel */}
      <div className="flex flex-col md:flex-row items-stretch gap-8">
        
        {/* Left image and thumbnail list column */}
        <div className="flex-1 space-y-4">
          <div className="h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-amber-200/20 relative shadow-sm">
            <img 
              src={activeImage} 
              alt={product.title} 
              className="w-full h-full object-cover"
            />
            {product.weddingType && product.weddingType !== 'General' && (
              <span className="absolute top-4 left-4 bg-[#5C0612] text-amber-300 text-xs font-black tracking-widest uppercase px-3 py-1 rounded">
                Traditional {product.weddingType}
              </span>
            )}
          </div>

          {/* Thumbnails array if any */}
          <div className="flex gap-2">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(imgUrl)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                  activeImage === imgUrl ? 'border-[#5C0612] scale-95 shadow-sm' : 'border-transparent opacity-80'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right buy specifications details column */}
        <div className="w-full md:w-[480px] bg-white rounded-2xl border border-amber-200/25 p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Badges details layout */}
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block">{product.category}</span>
                <h2 className="text-xl sm:text-2xl font-serif-wedding font-black text-[#5C0612] leading-snug pt-1">
                  {product.title}
                </h2>
              </div>

              <button
                onClick={() => onToggleWishlistProduct(product.id)}
                className="w-10 h-10 border border-amber-100 bg-amber-50/20 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 shrink-0 transition"
                title="Add product to wishlist"
              >
                <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
              </button>
            </div>

            {/* Ratings average indicator */}
            <div className="flex items-center space-x-6 py-2 border-y border-amber-100/50 text-xs">
              <span className="flex items-center text-amber-600 font-bold">
                <Star className="w-4 h-4 fill-amber-300 text-amber-500 mr-1" />
                <span>{product.rating} / 5.0 Rating</span>
              </span>
              <span className="text-gray-400 font-semibold">•</span>
              <span className="text-green-700 font-bold flex items-center">
                <ShieldCheck className="w-4 h-4 text-green-600 mr-1" /> Verified Stock ({product.stock} units)
              </span>
            </div>

            {/* Description Text */}
            <p className="text-xs text-gray-600 leading-relaxed font-normal">
              {product.description}
            </p>

            {/* Variant Switchers block if any exist */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2 pt-2 text-left">
                <span className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Select Style Color/Box Type</span>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelectedVariant(v)}
                      className={`text-xs px-3.5 py-1.5 rounded-lg font-bold border transition ${
                        selectedVariant === v
                          ? 'border-[#5C0612] bg-[#5C0612] text-white shadow-sm'
                          : 'border-amber-200/40 bg-amber-50/10 text-[#5C0612] hover:bg-amber-50/50'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity control panel */}
            <div className="space-y-2 pt-2 text-left">
              <span className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Specify Order Quantity</span>
              <div className="flex items-center space-x-3.5">
                <div className="flex items-center border border-amber-200 bg-[#FCFBF7] rounded-lg">
                  <button
                    onClick={decrementQty}
                    className="p-2 hover:bg-neutral-100 rounded-l-lg transition-colors text-gray-600 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-5 text-sm font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={incrementQty}
                    className="p-2 hover:bg-neutral-100 rounded-r-lg transition-colors text-gray-600 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[11px] text-gray-400 font-medium">Bulk packing rates are available.</span>
              </div>
            </div>

          </div>

          {/* Action buy and checkout details */}
          <div className="pt-6 border-t border-amber-100/60 space-y-4">
            
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Total price list</span>
              <span className="text-2xl font-black text-gray-950">₹{(product.price * quantity).toLocaleString()}</span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <button
                onClick={handleAddToCart}
                className="w-full border-2 border-[#5C0612] text-[#5C0612] hover:bg-amber-50 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4 text-[#5C0612]" />
                <span>Add To Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full bg-[#5C0612] hover:bg-[#800020] text-amber-50 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition flex items-center justify-center space-x-2 shadow cursor-pointer"
              >
                <CreditCard className="w-4 h-4 text-amber-300" />
                <span>Checkout Now</span>
              </button>
            </div>

            {/* Delivery warnings / Bihar zones */}
            <div className="pt-3 border-t border-dashed border-amber-100 space-y-1 text-xs font-normal">
              <p className="text-gray-500 font-medium flex items-center">
                <Truck className="w-4 h-4 text-amber-500 mr-2 shrink-0" />
                <span>{product.deliveryInfo}</span>
              </p>
              <p className="text-gray-400 text-[10px] leading-relaxed pl-6">
                Note: Standard next-day shipping applies only to home addresses registered inside Gaya municipality limits or Nawada city limits.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Related Products list layout */}
      <section id="related-items-sec" className="space-y-6 pt-6 border-t border-amber-200/20 text-left">
        <div>
          <span className="text-xs text-amber-500 font-bold uppercase tracking-wider block">Recommended with this item</span>
          <h3 className="text-xl sm:text-2xl font-serif-wedding font-bold text-[#5C0612]">Complete Wedding Set</h3>
          <div className="w-16 h-0.5 bg-[#D4AF37] mt-1"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => onNavigate('product-detail', { id: p.id })}
              className="bg-white rounded-xl border border-amber-200/20 shadow-sm p-4 cursor-pointer hover:shadow hover:border-amber-400/50 transition flex flex-col justify-between h-full group"
            >
              <div className="h-36 rounded-lg overflow-hidden mb-3 bg-neutral-100">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
              </div>
              <div className="space-y-1.5 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h4 className="font-serif-wedding font-bold text-sm text-[#5C0612] line-clamp-1 group-hover:text-amber-800 transition">
                    {p.title}
                  </h4>
                  <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">{p.description}</p>
                </div>
                <div className="pt-2 border-t border-amber-50 flex items-center justify-between">
                  <span className="font-extrabold text-sm text-gray-900">₹{p.price.toLocaleString()}</span>
                  <span className="bg-amber-100 text-[#5C0612] font-black text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                    {p.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
