import React, { useState } from 'react';
import { CreditCard, ShoppingBag, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

interface CartItem {
  productId: string;
  productTitle: string;
  price: number;
  quantity: number;
  variant?: string;
  image: string;
}

interface CheckoutViewProps {
  cart: CartItem[];
  onClearCart: () => void;
  onNavigate: (page: string, params?: any) => void;
}

export default function CheckoutView({ cart, onClearCart, onNavigate }: CheckoutViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    district: 'Gaya',
    paymentMethod: 'cod'
  });

  const [checkoutCompleted, setCheckoutCompleted] = useState(false);
  const [orderIdState, setOrderIdState] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = subtotal > 1500 ? 0 : 150;
  const grandTotal = subtotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert('Please fill out Name, Phone, and Delivery Address.');
      return;
    }

    const oId = 'ord_' + Math.floor(100000 + Math.random() * 900000);
    setOrderIdState(oId);

    // Save order in localStorage so it persists on dashboards!
    const savedOrders = JSON.parse(localStorage.getItem('shaadimarket_orders') || '[]');
    const newOrder = {
      id: oId,
      items: cart.map(item => ({
        productId: item.productId,
        productTitle: item.productTitle,
        price: item.price,
        quantity: item.quantity,
        variant: item.variant || '',
        image: item.image
      })),
      customerName: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      district: formData.district,
      subtotal: grandTotal,
      paymentMethod: formData.paymentMethod === 'cod' ? 'Cash On Delivery' : 'UPI Payment QR',
      status: 'Confirmed',
      date: new Date().toISOString().split('T')[0]
    };

    savedOrders.unshift(newOrder);
    localStorage.setItem('shaadimarket_orders', JSON.stringify(savedOrders));

    setCheckoutCompleted(true);
    onClearCart();
  };

  if (checkoutCompleted) {
    return (
      <div id="checkout-finished-view" className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-700 mx-auto border border-green-200">
          <ShieldCheck className="w-8 h-8" />
        </div>
        
        <div className="space-y-2">
          <h3 className="font-serif-wedding font-black text-[#5C0612] text-2.5xl">Wedding Order Placed!</h3>
          <p className="text-sm text-gray-500 font-medium">Order ID: <span className="font-bold text-[#5C0612]">{orderIdState}</span></p>
          <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
            Beautiful choice! Your order has been registered on ShaadiMarket.in. A dispatch assistant will connect via phone to verify your exact street street coordinates in <span className="font-semibold text-gray-950">{formData.district}</span>.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => onNavigate('home')}
            className="bg-white hover:bg-neutral-50 text-gray-700 border border-gray-300 px-6 py-3 rounded-lg text-xs font-bold uppercase transition"
          >
            Go back to homepage
          </button>
          <button
            onClick={() => onNavigate('user-dashboard')}
            className="bg-[#5C0612] hover:bg-[#800020] text-amber-50 px-6 py-3 rounded-lg text-xs font-bold uppercase transition shadow"
          >
            View my orders ledger
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="checkout-form-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-8 text-left">
      
      {/* Back to Cart */}
      <button
        onClick={() => onNavigate('cart')}
        className="flex items-center space-x-1 text-xs text-[#5C0612] font-black uppercase hover:translate-x-[-2px] transition border-b border-amber-600 pb-0.5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to shopping cart</span>
      </button>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Core checkout details form */}
        <div className="flex-1 bg-white rounded-2xl border border-amber-200/20 p-6 sm:p-8 shadow-sm">
          <h3 className="font-serif-wedding font-bold text-[#5C0612] text-xl border-b border-amber-50 pb-2 mb-6">Delivery & Customer Details</h3>
          
          <form onSubmit={handleOrderSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Recipient Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none focus:border-[#5C0612]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Mobile Number *</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="10 digit number"
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none focus:border-[#5C0612]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Delivery District</label>
                <select
                  name="district"
                  value={formData.district}
                  onChange={handleInputChange}
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none"
                >
                  <option value="Gaya">Gaya (Including Bodhgaya)</option>
                  <option value="Nawada">Nawada District</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Full Delivery Address *</label>
              <textarea
                name="address"
                required
                rows={3}
                value={formData.address}
                onChange={handleInputChange}
                className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none resize-none"
                placeholder="Street layout, building name, landmark details..."
              ></textarea>
            </div>

            {/* Payment Method selectors */}
            <div className="space-y-3 pt-2">
              <span className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Payment Protocol Method</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                
                <label className={`p-4 rounded-xl border-2 cursor-pointer flex items-start space-x-3 transition ${
                  formData.paymentMethod === 'cod' ? 'border-[#5C0612] bg-[#5C0612]/5 text-gray-950' : 'border-amber-200/30'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    id="payments-radio-cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                    className="accent-[#5C0612] mt-0.5 shrink-0"
                  />
                  <div className="text-left leading-tight">
                    <span className="font-bold block">Cash On Delivery (COD)</span>
                    <span className="text-[10px] text-gray-500 block">Pay cash or scan QR at delivery.</span>
                  </div>
                </label>

                <label className={`p-4 rounded-xl border-2 cursor-pointer flex items-start space-x-3 transition ${
                  formData.paymentMethod === 'upi' ? 'border-[#5C0612] bg-[#5C0612]/5 text-gray-955' : 'border-amber-200/30'
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    id="payments-radio-upi"
                    checked={formData.paymentMethod === 'upi'}
                    onChange={handleInputChange}
                    className="accent-[#5C0612] mt-0.5 shrink-0"
                  />
                  <div className="text-left leading-tight">
                    <span className="font-bold block">Google Pay / PhonePe QR</span>
                    <span className="text-[10px] text-gray-500 block">Secure payment via simulated UPI.</span>
                  </div>
                </label>

              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#5C0612] hover:bg-[#800020] text-amber-50 py-3.5 rounded-lg text-xs font-bold uppercase tracking-widest transition flex items-center justify-center space-x-2 shadow cursor-pointer"
            >
              <CreditCard className="w-4 h-4 text-amber-300" />
              <span>Confirm Wedding Order (₹{grandTotal.toLocaleString()})</span>
            </button>
          </form>
        </div>

        {/* Order Items Summary bar */}
        <div className="w-full lg:w-[380px] bg-[#FCFBF7] rounded-2xl border border-amber-200/25 p-5 shadow-sm space-y-6 flex flex-col justify-between h-fit">
          <div className="space-y-4">
            <span className="text-[11px] text-gray-400 font-bold uppercase tracking-widest block font-serif-wedding text-left">Your Order Summary ({cart.length} items)</span>
            
            <div className="space-y-3.5 divide-y divide-amber-150 py-1 overflow-y-auto max-h-[220px]">
              {cart.map((item, id) => (
                <div key={id} className="pt-3.5 first:pt-0 flex items-center space-x-3 text-xs leading-none">
                  <img src={item.image} alt={item.productTitle} className="w-10 h-10 rounded object-cover shrink-0 border" />
                  <div className="flex-1 min-w-0 text-left">
                    <h5 className="font-bold text-gray-800 truncate" title={item.productTitle}>{item.productTitle}</h5>
                    <span className="text-[10px] text-gray-400 block mt-1">Qty: {item.quantity} • {item.variant || 'Standard'}</span>
                  </div>
                  <span className="font-extrabold text-gray-900 shrink-0">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Calculations summaries */}
            <div className="space-y-2 border-t border-amber-200/50 pt-4 text-xs text-gray-655 text-left">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Bihar Shipping</span>
                <span>{shippingFee === 0 ? <span className="text-green-700">Free</span> : `₹${shippingFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-black text-gray-950 pt-1.5 border-t border-dotted">
                <span>Total Due Amount</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-100/40 p-4 rounded-xl border border-amber-200/20 text-xs text-amber-900 text-left flex items-start space-x-3 font-normal">
            <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="leading-snug">
              ShaadiMarket manages all packaging securely. Sweets items are baked fresh and delivered directly to Gaya or Nawada within chosen time gates.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
