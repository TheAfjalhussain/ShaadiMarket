import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import HomeView from './components/HomeView';
import VendorsView from './components/VendorsView';
import VendorDetailView from './components/VendorDetailView';
import ProductsView from './components/ProductsView';
import ProductDetailView from './components/ProductDetailView';
import CollectionsView from './components/CollectionsView';
import ServicesView from './components/ServicesView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import SearchView from './components/SearchView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import UserDashboard from './components/UserDashboard';
import VendorDashboard from './components/VendorDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Product, Vendor, VENDORS } from './data/mockData';
import Hire from "./components/Hire.tsx";

interface CartItem {
  productId: string;
  productTitle: string;
  price: number;
  quantity: number;
  variant?: string;
  image: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentParams, setCurrentParams] = useState<any>({});
  
  // Simulation roles: 'user', 'vendor', 'admin'
  const [userRole, setUserRole] = useState<'user' | 'vendor' | 'admin'>('user');

  // Unified global vendors list state synchronizer loaded from localStorage or fallback
  const [vendorsList, setVendorsList] = useState<Vendor[]>(() => {
    const saved = localStorage.getItem('shaadimarket_admin_vendors');
    return saved ? JSON.parse(saved) : VENDORS;
  });

  // Track the changes in localStorage dynamically
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('shaadimarket_admin_vendors');
      if (saved) {
        setVendorsList(JSON.parse(saved));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Bookmarks saved states
  const [savedVendorIds, setSavedVendorIds] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('shaadimarket_saved_vendors') || '[]');
  });

  const [wishlistProductIds, setWishlistProductIds] = useState<string[]>(() => {
    return JSON.parse(localStorage.getItem('shaadimarket_wishlist_products') || '[]');
  });

  // Shopping E-commerce Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    return JSON.parse(localStorage.getItem('shaadimarket_cart') || '[]');
  });

  // Global overlay search open
  const [searchOpen, setSearchOpen] = useState(false);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem('shaadimarket_saved_vendors', JSON.stringify(savedVendorIds));
  }, [savedVendorIds]);

  useEffect(() => {
    localStorage.setItem('shaadimarket_wishlist_products', JSON.stringify(wishlistProductIds));
  }, [wishlistProductIds]);

  useEffect(() => {
    localStorage.setItem('shaadimarket_cart', JSON.stringify(cart));
  }, [cart]);

  // Navigate function matching React framework requirements
  const handleNavigate = (page: string, params: any = {}) => {
    setCurrentPage(page);
    setCurrentParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle saving bookmark vendors
  const handleToggleSaveVendor = (id: string) => {
    setSavedVendorIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Toggle wishlist products
  const handleToggleWishlistProduct = (id: string) => {
    setWishlistProductIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Add E-commerce item to cart
  const handleAddToCart = (product: Product, quantity: number, variant?: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.variant === variant
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      } else {
        return [
          ...prev,
          {
            productId: product.id,
            productTitle: product.title,
            price: product.price,
            quantity: quantity,
            variant: variant,
            image: product.image,
          },
        ];
      }
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number, variant?: string) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, variant);
      return;
    }
    setCart((prev) => {
      return prev.map((item) => {
        if (item.productId === productId && item.variant === variant) {
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const handleRemoveCartItem = (productId: string, variant?: string) => {
    setCart((prev) => {
      return prev.filter((item) => !(item.productId === productId && item.variant === variant));
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Switch role router effect
  const handleRoleChange = (role: 'user' | 'vendor' | 'admin') => {
    setUserRole(role);
    if (role === 'user') {
      handleNavigate('user-dashboard');
    } else if (role === 'vendor') {
      handleNavigate('vendor-dashboard');
    } else {
      handleNavigate('admin-dashboard');
    }
  };

  const handleSearch = (category: string, district: string) => {
    handleNavigate('vendors', { category, district });
  };

  return (
    <div id="shaadi-market-root" className="min-h-screen bg-[#FCFBF7] text-[#1A1A1A] flex flex-col justify-between font-sans relative">
      
      {/* Global Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        userRole={userRole}
        onChangeRole={handleRoleChange}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        onSearchClick={() => setSearchOpen(true)}
      />

      {/* Primary Page Router Render Component */}
      <main className="flex-1 pb-24 sm:pb-8">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSearch={handleSearch}
            savedVendorIds={savedVendorIds}
            onToggleSaveVendor={handleToggleSaveVendor}
          />
        )}

        {currentPage === 'vendors' && (
          <VendorsView
            onNavigate={handleNavigate}
            savedVendorIds={savedVendorIds}
            onToggleSaveVendor={handleToggleSaveVendor}
            initialSearchCategory={currentParams.category || ''}
            initialSearchDistrict={currentParams.district || ''}
          />
        )}

        {currentPage === 'vendor-detail' && (
          <VendorDetailView
            vendorId={currentParams.id}
            vendorsList={vendorsList}
            onNavigate={handleNavigate}
            savedVendorIds={savedVendorIds}
            onToggleSaveVendor={handleToggleSaveVendor}
          />
        )}

        {currentPage === 'products' && (
          <ProductsView
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            wishlistProductIds={wishlistProductIds}
            onToggleWishlistProduct={handleToggleWishlistProduct}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailView
            productId={currentParams.id}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            wishlistProductIds={wishlistProductIds}
            onToggleWishlistProduct={handleToggleWishlistProduct}
          />
        )}

        {currentPage === 'collections' && (
          <CollectionsView
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'services' && (
          <ServicesView
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'about' && (
          <AboutView />
        )}

        {currentPage === 'hiring' && (
          <Hire />
        )}

        {currentPage === 'contact' && (
          <ContactView />
        )}

        {currentPage === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            cart={cart}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'user-dashboard' && (
          <UserDashboard
            onNavigate={handleNavigate}
            savedVendorIds={savedVendorIds}
            onToggleSaveVendor={handleToggleSaveVendor}
            wishlistProductIds={wishlistProductIds}
            onToggleWishlistProduct={handleToggleWishlistProduct}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'vendor-dashboard' && (
          <VendorDashboard
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'admin-dashboard' && (
          <AdminDashboard />
        )}
      </main>

      {/* Bottom Sticky responsive visual nav bar */}
      <MobileNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        userRole={userRole}
      />

      {/* Global Interactive Search overlay */}
      {searchOpen && (
        <SearchView
          onNavigate={handleNavigate}
          onClose={() => setSearchOpen(false)}
        />
      )}

      {/* Footer Design layout */}
      <footer id="global-layout-footer" className="bg-[#1A1A1A] text-white py-12 border-t border-[#D4AF37]/30 text-xs text-left hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <h4 className="font-serif-wedding font-black text-[#D4AF37] text-lg">ShaadiMarket.in</h4>
            <p className="text-gray-400 font-sans leading-relaxed">
              Elevating and digitizing micro-wedding operators in Swarajpuri, Bodhgaya, Gaya town, and Nawada districts since 2026.
            </p>
          </div>
          
          <div className="space-y-3">
            <h5 className="font-serif-wedding font-bold text-white text-sm">Wedding Categories</h5>
            <div className="space-y-2 text-gray-400">
              <button onClick={() => handleNavigate('vendors', { category: 'Venues' })} className="block hover:text-white transition">Banquet lawns</button>
              <button onClick={() => handleNavigate('vendors', { category: 'Photographers' })} className="block hover:text-white transition">Wedding photographers</button>
              <button onClick={() => handleNavigate('vendors', { category: 'Decorators' })} className="block hover:text-white transition">Decorations</button>
              <button onClick={() => handleNavigate('products')} className="block hover:text-white transition">Traditional Puja & Nikah kits</button>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif-wedding font-bold text-white text-sm">Company Pages</h5>
            <div className="space-y-2 text-gray-400">
              <button onClick={() => handleNavigate('about')} className="block hover:text-white transition">Our Story</button>
              <button onClick={() => handleNavigate('services')} className="block hover:text-white transition">Services Grid</button>
              <button onClick={() => handleNavigate('contact')} className="block hover:text-white transition">Helpline Hotline</button>
              <button onClick={() => {
                alert('Privacy Policy simulated sandbox document.');
              }} className="block hover:text-white transition">Privacy Notice</button>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif-wedding font-bold text-white text-sm">Gaya Office Base</h5>
            <p className="text-gray-400 leading-normal font-sans">
              Swarajpuri road, near Gandhi Maidan, Gaya town, Bihar, Pin 823001
            </p>
            <p className="text-gray-400 font-sans pt-1">
              WhatsApp Support: +91 7667845540
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 mt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-[10px] uppercase font-bold tracking-widest gap-4">
          <span>© 2026 ShaadiMarket.in. Handcrafted directly in Bihar. All claims verified.</span>
        </div>
      </footer>

    </div>
  );
}
