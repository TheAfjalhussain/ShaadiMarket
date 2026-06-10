import React from 'react';
import { Home, Users, ShoppingCart, User } from 'lucide-react';

interface MobileNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
  userRole: 'user' | 'vendor' | 'admin';
}

export default function MobileNav({ currentPage, onNavigate, cartCount, userRole }: MobileNavProps) {
  const getDashboardPage = () => {
    if (userRole === 'admin') return 'admin-dashboard';
    if (userRole === 'vendor') return 'vendor-dashboard';
    return 'user-dashboard';
  };

  const isCurrentGroup = (page: string) => {
    if (page === 'profile') {
      return currentPage.includes('dashboard');
    }
    return currentPage === page;
  };

  return (
    <div 
      id="mobile-bottom-bar" 
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-amber-100/80 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] px-4 py-2 flex justify-around items-center z-40 pb-safe"
    >
      <button
        id="mobile-nav-bottom-home"
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentPage === 'home' ? 'text-[#5C0612] font-semibold' : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] tracking-wide">Home</span>
      </button>

      <button
        id="mobile-nav-bottom-vendors"
        onClick={() => onNavigate('vendors')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentPage === 'vendors' ? 'text-[#5C0612] font-semibold' : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <Users className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] tracking-wide">Vendors</span>
      </button>

      <button
        id="mobile-nav-bottom-cart"
        onClick={() => onNavigate('cart')}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors relative ${
          currentPage === 'cart' ? 'text-[#5C0612] font-semibold' : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <ShoppingCart className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] tracking-wide">Cart</span>
        {cartCount > 0 && (
          <span className="absolute top-0 right-2 bg-[#D4AF37] text-[#5C0612] font-bold text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>

      <button
        id="mobile-nav-bottom-profile"
        onClick={() => onNavigate(getDashboardPage())}
        className={`flex flex-col items-center justify-center w-14 py-1 transition-colors ${
          currentPage.includes('dashboard') ? 'text-[#5C0612] font-semibold' : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <User className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] tracking-wide">Profile</span>
      </button>
    </div>
  );
}
