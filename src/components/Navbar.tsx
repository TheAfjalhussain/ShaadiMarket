import React, { useState } from 'react';
import { Phone, CheckCircle2, MessageSquare, Search, ShoppingCart, User, Menu, X, ChevronDown, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
  cartCount: number;
  onSearchClick: () => void;
  userRole: 'user' | 'vendor' | 'admin';
  onChangeRole: (role: 'user' | 'vendor' | 'admin') => void;
}

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  onSearchClick,
  userRole,
  onChangeRole
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const navItems = [
    { label: 'Home', page: 'home' },
    { label: 'Vendors', page: 'vendors' },
    { label: 'Products', page: 'products' },
    { label: 'Collections', page: 'collections' },
    { label: 'Services', page: 'services' },
    { label: 'About Us', page: 'about' },
    { label: 'Hiring', page: 'hiring' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  const getDashboardLabel = () => {
    if (userRole === 'admin') return 'Admin Portal';
    if (userRole === 'vendor') return 'Vendor Panel';
    return 'My Profile';
  };

  const getDashboardPage = () => {
    if (userRole === 'admin') return 'admin-dashboard';
    if (userRole === 'vendor') return 'vendor-dashboard';
    return 'user-dashboard';
  };

  return (
    <header className="w-full z-50">
      {/* Upper Info Bar */}
      <div id="upper-navbar" className="bg-[#5C0612] text-amber-50 text-xs py-2 px-4 shadow-inner border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Leftside info */}
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-[11px] uppercase tracking-wider font-semibold text-amber-300">
              <Award className="w-3 H-3 mr-1" /> Wedding Marketplace
            </span>
          </div>

          {/* Rightside info & simulation switcher */}
          <div className="flex items-center space-x-4">
            <a href="tel:+917667845540" className="flex items-center hover:text-amber-300 transition-colors">
              <Phone className="w-3 h-3 mr-1" /> +91 7667845540
            </a>
            <span className="text-amber-500/50">|</span>
            
            {/* Dynamic Role Switcher for simulation purposes */}
            <div className="relative">
              <button
                id="role-dropdown-btn"
                onClick={() => setShowRoleSelector(!showRoleSelector)}
                className="flex items-center space-x-1 hover:text-amber-300 font-semibold uppercase tracking-wider text-[11px] transition-colors focus:outline-none"
              >
                <span>View As: {userRole}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {showRoleSelector && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute right-0 mt-2 bg-white text-gray-800 rounded-md shadow-2xl border border-amber-200/50 p-1 w-40 z-50"
                  >
                    {(['user', 'vendor', 'admin'] as const).map((role) => (
                      <button
                        key={role}
                        id={`role-btn-${role}`}
                        onClick={() => {
                          onChangeRole(role);
                          setShowRoleSelector(false);
                          handleNavClick(role === 'admin' ? 'admin-dashboard' : role === 'vendor' ? 'vendor-dashboard' : 'user-dashboard');
                        }}
                        className={`w-full text-left px-3 py-1.5 text-xs rounded hover:bg-amber-50 flex items-center justify-between ${
                          userRole === role ? 'text-[#5C0612] font-bold bg-amber-50/50' : 'text-gray-600'
                        }`}
                      >
                        <span className="capitalize">{role} View</span>
                        {userRole === role && <CheckCircle2 className="w-3 h-3 text-[#5C0612]" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Main Luxury Sticky Navbar */}
      <nav id="main-navigation" className="sticky top-0 bg-[#FCFBF7]/95 backdrop-blur-md border-b border-amber-100/80 transition-all duration-300 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center h-20">
            {/* Brand/Logo Area */}
            <div 
              id="brand-logo" 
              onClick={() => handleNavClick('home')} 
              className="flex items-center space-x-2.5 cursor-pointer group"
            >
              <div>
                <h1 className="text-xl md:text-2xl font-serif-wedding font-black text-[#5C0612] leading-none tracking-wide group-hover:text-amber-800 transition-colors">
                  ShaadiMarket
                </h1>
                <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] block font-semibold">
                  Local Wedding Bazaar
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Array */}
            <div className="hidden lg:flex items-center space-x-7">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  id={`nav-item-${item.page}`}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1.5 ${
                    currentPage === item.page
                      ? 'text-[#5C0612] font-bold'
                      : 'text-gray-700 hover:text-[#5C0612]'
                  }`}
                >
                  {item.label}
                  {currentPage === item.page && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Interactive Actions Icons (Cart, Search, Profile) */}
            <div className="hidden md:flex items-center space-x-5">
              <button
                id="search-trigger-btn"
                onClick={onSearchClick}
                className="p-2 text-gray-600 hover:text-[#5C0612] hover:bg-neutral-100 rounded-full transition-colors"
                title="Search vendors and packages"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                id="cart-trigger-btn"
                onClick={() => handleNavClick('cart')}
                className="p-2 text-gray-600 hover:text-[#5C0612] hover:bg-neutral-100 rounded-full transition-colors relative"
                title="View wedding products cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#5C0612] font-bold text-[10px] rounded-full w-4.5 h-4.5 flex items-center justify-center border border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                id="dashboard-trigger-btn"
                onClick={() => handleNavClick(getDashboardPage())}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-full border border-[#D4AF37]/40 text-sm font-semibold transition-all ${
                  currentPage.includes('dashboard')
                    ? 'bg-[#5C0612] text-white border-transparent'
                    : 'bg-amber-50/40 text-[#5C0612] hover:bg-amber-100/50'
                }`}
              >
                <User className="w-4 h-4" />
                <span>{getDashboardLabel()}</span>
              </button>
            </div>

            {/* Mobile Hamburger Trigger & Cart */}
            <div className="flex items-center space-x-3 lg:hidden">
              <button
                id="mobile-search-trigger"
                onClick={onSearchClick}
                className="p-2 text-gray-600 hover:text-[#5C0612]"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                id="mobile-cart-trigger"
                onClick={() => handleNavClick('cart')}
                className="p-2 text-gray-600 hover:text-[#5C0612] relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-[#D4AF37] text-[#5C0612] font-semibold text-[9px] rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                id="mobile-menu-hamburger"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-gray-800 hover:text-[#5C0612]"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Fullscreen Animated Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-[#FCFBF7] border-t border-amber-100 overflow-hidden shadow-xl"
            >
              <div className="px-4 py-6 space-y-3.5">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    id={`mobile-nav-${item.page}`}
                    onClick={() => handleNavClick(item.page)}
                    className={`block w-full text-left py-2.5 px-4 rounded-lg text-base font-semibold ${
                      currentPage === item.page
                        ? 'bg-amber-50 text-[#5C0612] font-bold'
                        : 'text-gray-800 hover:bg-neutral-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                
                <div className="pt-4 border-t border-amber-100/80 space-y-3">
                  <button
                    id="mobile-nav-dashboard"
                    onClick={() => handleNavClick(getDashboardPage())}
                    className="flex items-center space-x-2 w-full py-3 px-4 bg-[#5C0612] hover:bg-[#800020] text-white rounded-lg text-center justify-center font-bold"
                  >
                    <User className="w-4 h-4" />
                    <span>{getDashboardLabel()} Dashboard</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
