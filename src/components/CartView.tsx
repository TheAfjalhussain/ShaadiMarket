import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight, ArrowLeft } from 'lucide-react';

interface CartItem {
  productId: string;
  productTitle: string;
  price: number;
  quantity: number;
  variant?: string;
  image: string;
}

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number, variant?: string) => void;
  onRemoveItem: (productId: string, variant?: string) => void;
  onNavigate: (page: string, params?: any) => void;
}

export default function CartView({ cart, onUpdateQuantity, onRemoveItem, onNavigate }: CartViewProps) {
  
  // Computations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = subtotal > 1500 ? 0 : subtotal === 0 ? 0 : 150;
  const grandTotal = subtotal + shippingFee;

  return (
    <div id="shopping-cart-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Title block */}
      <div className="space-y-1 border-b border-amber-200/20 pb-4 text-left">
        <span className="text-xs uppercase tracking-[0.2em] font-black text-[#5C0612] block">Your Booking Bundle</span>
        <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          Ceremony Essentials Cart
        </h2>
        <p className="text-xs text-gray-500">Review your chosen Nikah kits, Puja kits, dry fruit hampers and wedding accessories before verifying order details.</p>
      </div>

      {cart.length === 0 ? (
        <div id="cart-empty-fallback" className="bg-[#FCFBF7] border border-dashed border-amber-200 rounded-3xl p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mx-auto border border-amber-200/50">
            <ShoppingCart className="w-6 h-6 text-[#5C0612]" />
          </div>
          <h4 className="font-serif-wedding font-bold text-xl text-[#5C0612]">Your Cart is Currently Empty</h4>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            You haven’t added any wedding products, ceremonial kits, or return gift hampers yet. Explore our list to find essential preparations.
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 text-xs px-6 py-3 rounded-full font-bold uppercase transition block mx-auto"
          >
            Browse Products & Kits
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* Cart items listing segment */}
          <div className="flex-1 space-y-4">
            <div className="bg-white rounded-2xl border border-amber-200/20 shadow-sm p-4 sm:p-6 divide-y divide-amber-100">
              {cart.map((item, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-center gap-4 text-left">
                  
                  {/* Thumbnail and title details */}
                  <img src={item.image} alt={item.productTitle} className="w-20 h-20 rounded-lg object-cover border border-amber-100 shrink-0" />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif-wedding font-bold text-[#5C0612] text-sm sm:text-base pr-4">{item.productTitle}</h4>
                    {item.variant && (
                      <span className="inline-block text-[10px] bg-amber-50 border border-amber-200/30 text-amber-800 font-bold px-2 py-0.5 rounded mt-1">
                        Variant: {item.variant}
                      </span>
                    )}
                    <div className="text-xs font-black text-gray-900 mt-1">₹{item.price.toLocaleString()} each</div>
                  </div>

                  {/* Quantity adjustments and delete */}
                  <div className="flex items-center space-x-6 shrink-0">
                    <div className="flex items-center border border-amber-100 bg-[#FCFBF7] rounded-lg text-xs">
                      <button
                        onClick={() => onUpdateQuantity(item.productId, item.quantity - 1, item.variant)}
                        className="p-1 px-2.5 hover:bg-neutral-50 transition text-gray-600 rounded-l-lg cursor-pointer font-bold"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-bold text-gray-900">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.productId, item.quantity + 1, item.variant)}
                        className="p-1 px-2.5 hover:bg-neutral-50 transition text-gray-600 rounded-r-lg cursor-pointer font-bold"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.productId, item.variant)}
                      className="p-2 hover:bg-red-50 text-red-600 rounded-full transition"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('products')}
              className="flex items-center space-x-1 text-xs text-[#5C0612] font-black uppercase hover:translate-x-[-2px] transition self-start pt-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse More items</span>
            </button>
          </div>

          {/* Checkout billing panel column */}
          <div className="w-full lg:w-[380px] bg-white rounded-2xl border border-amber-200/25 p-6 shadow-sm flex flex-col justify-between h-fit space-y-6">
            <div className="space-y-4">
              <h3 className="font-serif-wedding font-bold text-[#5C0612] text-lg border-b border-amber-100 pb-2">Order Cost Calculations</h3>
              
              <div className="space-y-2.5 text-xs text-gray-650">
                <div className="flex justify-between">
                  <span>Subtotal sum</span>
                  <span className="font-bold text-gray-900">₹{subtotal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping Fee (Doorstep Bihar)</span>
                  <span className="font-bold text-gray-900">
                    {shippingFee === 0 ? <span className="text-green-700">Free Doorstep (Subtotal &gt; ₹1500)</span> : `₹${shippingFee}`}
                  </span>
                </div>
                
                {shippingFee > 0 && (
                  <p className="text-[10px] text-amber-600 bg-amber-50/50 p-2 rounded border border-amber-200/20">
                    ✨ Add <span className="font-bold">₹{1500 - subtotal}</span> more value to unlock absolute Free Shipping across Gaya & Nawada!
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-amber-100 flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-wider font-extrabold text-gray-500">Grand Total</span>
                <span className="text-xl font-black text-gray-950">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full bg-[#5C0612] hover:bg-[#800020] text-amber-50 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition flex items-center justify-center space-x-2 shadow cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-amber-300 animate-pulse" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
