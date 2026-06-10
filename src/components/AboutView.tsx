import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles, MapPin, Users, Check } from 'lucide-react';

export default function AboutView() {
  return (
    <div id="about-us-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-16 text-left">
      
      {/* Editorial Header */}
      <div className="space-y-2 border-b border-amber-200/20 pb-6 text-center max-w-3xl mx-auto">
        <span className="text-xs uppercase tracking-[0.25em] font-black text-amber-600 block">Our Roots and Devotion</span>
        <h2 className="text-4xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          About ShaadiMarket<span className="text-amber-500">.in</span>
        </h2>
        <div className="w-24 h-0.5 bg-[#D4AF37] mx-auto opacity-70 my-3"></div>
        <p className="text-sm text-gray-500 font-medium">
          The first dedicated digital wedding bazaar serving only Gaya & Nawada wedding couples and native operators.
        </p>
      </div>

      {/* 2 block visual presentation */}
      <div className="flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1 space-y-6">
          <span className="text-xs text-amber-600 font-bold uppercase tracking-widest block">Born in Magadh</span>
          <h3 className="text-3xl font-serif-wedding font-bold text-[#5C0612]">Reimagining Wedding Planning in Bihar</h3>
          <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-normal">
            For generations, wedding planning in Gaya and surrounding areas like Swarajpuri, Bodhgaya, and Nawada districts required families running door-to-door in extreme weather. Negotiating with decorators, sampling menus, and verifying bridal makeup quality was a game of chance.
          </p>
          <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-normal">
            <strong>ShaadiMarket</strong> was conceived to solve this. We are not a disconnected national search directory. We are native on-field partners who physically visit banquets, verify sound DJ setups, and test the freshness of decor flowers directly on ground.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-[#FCFBF7] p-4 rounded-xl border border-amber-200/20 flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-[#5C0612] shrink-0 mt-0.5" />
              <div>
                <h5 className="font-serif-wedding font-bold text-sm text-[#5C0612]">Bihar Focused</h5>
                <p className="text-[11px] text-gray-500">Exclusively optimized for families and wedding parties in Gaya, Bodhgaya, and Nawada town.</p>
              </div>
            </div>
            <div className="bg-[#FCFBF7] p-4 rounded-xl border border-amber-200/20 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-[#5C0612] shrink-0 mt-0.5" />
              <div>
                <h5 className="font-serif-wedding font-bold text-sm text-[#5C0612]">100% Vetted</h5>
                <p className="text-[11px] text-gray-500">Every single vendor has verified portfolios, photos, reviews, and actual pricing charts.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-[480px] h-[360px] rounded-2xl overflow-hidden shadow border border-amber-100">
          <img 
            src="https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&q=80&w=800" 
            alt="Traditional Wedding Setup Bihar" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Structured core alignment: Mission, Vision, Why Gaya/Nawada */}
      <section id="mission-values-section" className="bg-[#F7F4EB] rounded-3xl border border-amber-200/30 p-8 md:p-12 shadow-sm text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl"></div>
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div className="space-y-2">
            <h3 className="text-2.5xl font-serif-wedding font-bold text-[#5C0612]">Our Guiding Commitments</h3>
            <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-4 space-y-3 bg-white rounded-2xl border border-amber-100/55 shadow-sm text-center">
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-[#5C0612] mx-auto border border-amber-200/30">
                <Sparkles className="w-5 h-5 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-black text-[#5C0612] text-md">Platform Mission</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                To simplify wedding search by bringing all localized decorators, sound rentals, caterers, and venues onto a single trusted directory.
              </p>
            </div>

            <div className="p-4 space-y-3 bg-white rounded-2xl border border-amber-100/55 shadow-sm text-center">
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-[#5C0612] mx-auto border border-amber-200/30">
                <Heart className="w-5 h-5 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-black text-[#5C0612] text-md">Platform Vision</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                To help local Bihar wedding vendors digitize their portfolios easily and expand their bookings without costly aggregators.
              </p>
            </div>

            <div className="p-4 space-y-3 bg-white rounded-2xl border border-amber-100/55 shadow-sm text-center">
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-[#5C0612] mx-auto border border-amber-200/30">
                <Users className="w-5 h-5 text-[#5C0612]" />
              </div>
              <h4 className="font-serif-wedding font-black text-[#5C0612] text-md">Local Family Care</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                To stand by wedding hosts via continuous WhatsApp assistance, ensuring they remain completely stress-free during grand rituals.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Vendor Benefit Layout & Engagement */}
      <section id="vendors-benefits" className="space-y-6 text-left">
        <div className="space-y-1">
          <span className="text-xs text-amber-500 font-bold uppercase tracking-wider block">Empowering Local Bihar Talents</span>
          <h3 className="text-2.5xl font-serif-wedding font-bold text-[#5C0612]">How Vendors Benefit</h3>
          <div className="w-16 h-0.5 bg-[#D4AF37] mt-1"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-white rounded-2xl border border-amber-200/20 shadow-sm space-y-3">
            <span className="text-xs font-bold text-[#5C0612] uppercase tracking-wide flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-1.5" /> Fast Digital Showcase
            </span>
            <p className="text-xs text-gray-650 leading-relaxed">
              Native photographers, mehendi stars, and hall managers across Gaya & Nawada can present their packages, HD gallery files, and active reviews on a premium dedicated URL.
            </p>
          </div>

          <div className="p-6 bg-white rounded-2xl border border-amber-200/20 shadow-sm space-y-3">
            <span className="text-xs font-bold text-[#5C0612] uppercase tracking-wide flex items-center">
              <Check className="w-4 h-4 text-green-600 mr-1.5" /> High Quality Direct Leads
            </span>
            <p className="text-xs text-gray-600 leading-relaxed">
              We capture vetted booking details (name, guest counts, chosen package, dates) and pass them straight as clean coordinates, with zero commission markups.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
