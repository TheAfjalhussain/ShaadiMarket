import React, { useState, useEffect } from 'react';
import { MapPin, Phone, MessageSquare, Star, ShieldCheck, Heart, Clock, Calendar, Check, Send, Sparkles, ChevronLeft } from 'lucide-react';
import { Vendor, ServicePackage } from '../data/mockData';

interface VendorDetailViewProps {
  vendorId: string;
  vendorsList: Vendor[];
  onNavigate: (page: string, params?: any) => void;
  savedVendorIds: string[];
  onToggleSaveVendor: (id: string) => void;
  showFormDirectly?: boolean;
}

export default function VendorDetailView({
  vendorId,
  vendorsList,
  onNavigate,
  savedVendorIds,
  onToggleSaveVendor,
  showFormDirectly = false
}: VendorDetailViewProps) {
  const vendor = vendorsList.find((v) => v.id === vendorId);
  
  if (!vendor) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h3 className="text-2xl font-serif-wedding font-bold text-[#5C0612]">Vendor Not Found</h3>
        <p className="text-gray-500 text-sm">The vendor you are looking for does not exist or serves a different district at launcher.</p>
        <button
          onClick={() => onNavigate('vendors')}
          className="bg-[#5C0612] text-white px-6 py-2 rounded-full text-xs font-bold uppercase transition"
        >
          Return to Vendors Catalog
        </button>
      </div>
    );
  }

  // Gallery view state
  const [activeImage, setActiveImage] = useState(vendor.image);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    weddingDate: '',
    venue: '',
    district: vendor.district === 'Both' ? 'Gaya' : vendor.district,
    serviceType: vendor.category,
    packageSelection: vendor.packages[0]?.name || '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newReview, setNewReview] = useState({ userName: '', rating: 5, comment: '' });
  const [allReviews, setAllReviews] = useState(vendor.reviews);
  const [ratingAverage, setRatingAverage] = useState(vendor.rating);
  const [reviewsCountState, setReviewsCountState] = useState(vendor.reviewsCount);

  useEffect(() => {
    if (showFormDirectly) {
      const element = document.getElementById('enquiry-form-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [showFormDirectly]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.phone || !formData.weddingDate) {
      alert('Please fill out Name, Phone and Wedding Date.');
      return;
    }

    // Save actual enquiry in localStorage
    const savedEnquiries = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    const newEnquiry = {
      id: 'enq_' + Date.now(),
      type: 'Vendor',
      targetName: vendor.name,
      userName: formData.name,
      phone: formData.phone,
      email: formData.email,
      weddingDate: formData.weddingDate,
      venue: formData.venue || 'To be decided',
      district: formData.district,
      serviceType: formData.serviceType,
      packageSelection: formData.packageSelection,
      message: formData.message,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    savedEnquiries.unshift(newEnquiry);
    localStorage.setItem('shaadimarket_enquiries', JSON.stringify(savedEnquiries));

    setFormSubmitted(true);
    // Reset form fields
    setFormData({
      name: '',
      phone: '',
      email: '',
      weddingDate: '',
      venue: '',
      district: vendor.district === 'Both' ? 'Gaya' : vendor.district,
      serviceType: vendor.category,
      packageSelection: vendor.packages[0]?.name || '',
      message: ''
    });
  };

  const selectPackage = (packageName: string) => {
    setFormData(prev => ({
      ...prev,
      packageSelection: packageName
    }));
    const element = document.getElementById('enquiry-form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.userName || !newReview.comment) {
      alert('Please provide your name and a comment to post review.');
      return;
    }

    const reviewObj = {
      id: 'rev_' + Date.now(),
      userName: newReview.userName,
      rating: Number(newReview.rating),
      date: new Date().toISOString().split('T')[0],
      comment: newReview.comment
    };

    const updatedReviews = [reviewObj, ...allReviews];
    setAllReviews(updatedReviews);

    // Recalculate average rating dynamically for client experience
    const totalRating = updatedReviews.reduce((acc, r) => acc + r.rating, 0);
    const newAvg = Number((totalRating / updatedReviews.length).toFixed(1));
    setRatingAverage(newAvg);
    setReviewsCountState(updatedReviews.length);

    // Reset review input
    setNewReview({ userName: '', rating: 5, comment: '' });
  };

  const isSaved = savedVendorIds.includes(vendor.id);

  return (
    <div id="vendor-details-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-16 space-y-10">
      
      {/* Return button and main navigation */}
      <button
        id="back-to-list-btn"
        onClick={() => onNavigate('vendors')}
        className="flex items-center space-x-1 text-xs text-[#5C0612] font-extrabold uppercase hover:translate-x-[-4px] transition-transform self-start border-b border-amber-600 pb-0.5"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Vendors List</span>
      </button>

      {/* 1. Header Hero Panel */}
      <div className="flex flex-col lg:flex-row items-stretch gap-8">
        
        {/* Gallery column */}
        <div className="flex-1 space-y-4 text-left">
          <div className="h-[280px] sm:h-[420px] rounded-2xl overflow-hidden border border-amber-200/20 relative shadow-md">
            <img 
              src={activeImage} 
              alt={vendor.name} 
              className="w-full h-full object-cover transition-all duration-300"
            />
            {vendor.verified && (
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 bg-white rounded-full text-xs font-bold text-green-700 border border-green-200 flex items-center space-x-1.5 shadow-md">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Verified Partners</span>
              </div>
            )}
          </div>

          {/* Gallery Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {vendor.gallery.map((imgUrl, i) => (
              <button
                key={i}
                id={`thumb-${i}`}
                onClick={() => setActiveImage(imgUrl)}
                className={`h-16 sm:h-24 rounded-lg overflow-hidden border-2 transition-all ${
                  activeImage === imgUrl ? 'border-[#5C0612] scale-95 shadow-md' : 'border-transparent opacity-80 hover:opacity-100'
                }`}
              >
                <img src={imgUrl} alt="Thumbnail preview" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Essential info column */}
        <div className="w-full lg:w-[480px] flex flex-col justify-between text-left space-y-6 bg-white rounded-2xl border border-amber-200/30 p-6 sm:p-8 shadow-sm">
          <div className="space-y-4">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="inline-block bg-amber-50 text-[#5C0612] text-xs font-black tracking-widest uppercase px-3 py-1 rounded border border-amber-200/40">
                  {vendor.category}
                </span>
                <h2 className="text-2.5xl sm:text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide pt-2">
                  {vendor.name}
                </h2>
              </div>

              <button
                id="toggle-save-detail-btn"
                onClick={() => onToggleSaveVendor(vendor.id)}
                className="w-11 h-11 border border-amber-200 bg-amber-50/20 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 shrink-0 transition"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-600 text-red-600' : 'text-gray-500'}`} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-2 border-y border-amber-100 text-xs">
              <span className="flex items-center text-amber-600 font-bold">
                <Star className="w-4 h-4 fill-amber-300 text-amber-500 mr-1.5" />
                <span>{ratingAverage} / 5.0 ({reviewsCountState} Reviews)</span>
              </span>
              <span className="flex items-center text-gray-500 font-semibold">
                <MapPin className="w-4 h-4 text-amber-500 mr-1.5" />
                <span>Serving {vendor.district} District</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
              {vendor.description}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-[#FCFBF7] p-3 rounded-xl border border-amber-100">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Industry Experience</span>
                <span className="text-sm font-bold text-gray-800">{vendor.experience} in Bihar</span>
              </div>
              <div className="bg-[#FCFBF7] p-3 rounded-xl border border-amber-100">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Specific Area limit</span>
                <span className="text-sm font-bold text-gray-800 truncate block text-[13px]">{vendor.serviceArea}</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-amber-100 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Estimated Starting Budget</span>
              <span className="text-2xl font-black text-[#5C0612]">{vendor.startingPrice}</span>
            </div>

            {/* Direct Calls and Social Media Trigger Options */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href={`https://wa.me/${vendor.whatsapp}?text=Hello ${vendor.name}, I found your listing on ShaadiMarket.in and am planning a wedding. Are you available?`}
                target="_blank"
                rel="noreferrer"
                id="whatsapp-call-btn"
                className="bg-green-600 hover:bg-green-700 text-white rounded-xl py-3 flex flex-col items-center justify-center text-[10px] font-bold uppercase tracking-wider space-y-1 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:+91${vendor.phone}`}
                id="phone-call-btn"
                className="bg-neutral-800 hover:bg-black text-white rounded-xl py-3 flex flex-col items-center justify-center text-[10px] font-bold uppercase tracking-wider space-y-1 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Hotline</span>
              </a>

              <button
                id="scroll-to-enquiry-form"
                onClick={() => {
                  const el = document.getElementById('enquiry-form-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#D4AF37] hover:bg-[#C59B27] text-[#5C0612] rounded-xl py-3 flex flex-col items-center justify-center text-[10px] font-bold uppercase tracking-wider space-y-1 shadow-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* 2. Custom Pricing Packages Cards */}
      <section id="custom-pricing-packages" className="space-y-6 text-left">
        <div>
          <span className="text-xs text-amber-500 font-bold uppercase tracking-wider block">Available Packages</span>
          <h3 className="text-2xl font-serif-wedding font-bold text-[#5C0612]">Compare Service Packages</h3>
          <div className="w-16 h-0.5 bg-[#D4AF37] mt-1"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {vendor.packages.map((pkg, idx) => (
            <div
              key={idx}
              id={`package-pkg-${idx}`}
              className="bg-[#FCFBF7] rounded-xl border border-amber-200/40 p-6 flex flex-col justify-between space-y-6 shadow-sm relative group hover:border-[#5C0612] transition"
            >
              {idx === 1 && (
                <span className="absolute top-3 right-3 bg-[#5C0612] text-amber-300 text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                  Most Preferred Choice
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612]">{pkg.name}</h4>
                  <p className="text-2xl font-black text-gray-800 pt-1">{pkg.price}</p>
                </div>

                <ul className="space-y-2.5">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start text-xs text-gray-600">
                      <Check className="w-4 h-4 text-green-600 shrink-0 mr-2 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id={`choose-package-${idx}`}
                onClick={() => selectPackage(pkg.name)}
                className="w-full bg-white hover:bg-[#5C0612] hover:text-white text-[#5C0612] border border-[#5C0612] hover:border-transparent py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition"
              >
                Choose & Request availability
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Divided Layout: Booking Inquiry Form & Customer Reviews */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Enquiry Form Panel */}
        <div id="enquiry-form-section" className="flex-1 text-left bg-white rounded-2xl border border-amber-200/20 p-6 sm:p-8 shadow-sm">
          <div className="space-y-1 mb-6">
            <span className="text-xs text-amber-500 font-bold uppercase tracking-wider flex items-center">
              <Sparkles className="w-3.5 h-3.5 mr-1" /> Verified Availability Request
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-wedding font-bold text-[#5C0612]">Book/Enquire Wedding Catalog</h3>
            <p className="text-xs text-gray-500">Submit this lead request directly. ShaadiMarket guarantees a support coordinator response in Gaya & Nawada within 3 hours.</p>
          </div>

          {formSubmitted ? (
            <div id="enquiry-success" className="bg-amber-50/50 border border-amber-200 rounded-xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612]">Enquiry Lodged Successfully!</h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                Thank you. Your request for <span className="font-semibold text-gray-950">{vendor.name}</span> has been securely stored. You can track this custom lead under your Profile dashboard.
              </p>
              <button
                id="reset-form-btn"
                onClick={() => setFormSubmitted(false)}
                className="text-xs font-bold text-[#5C0612] uppercase tracking-wider border-b border-[#5C0612]"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Your Name <span className="text-red-600">*</span></label>
                  <input
                    type="text"
                    name="name"
                    id="enquiry-field-name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Mobile Number <span className="text-red-600">*</span></label>
                  <input
                    type="tel"
                    name="phone"
                    id="enquiry-field-phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 7667845540"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="enquiry-field-email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Wedding Date <span className="text-red-600">*</span></label>
                  <input
                    type="date"
                    name="weddingDate"
                    id="enquiry-field-date"
                    required
                    value={formData.weddingDate}
                    onChange={handleInputChange}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Venue Location (Area)</label>
                  <input
                    type="text"
                    name="venue"
                    id="enquiry-field-venue"
                    value={formData.venue}
                    onChange={handleInputChange}
                    placeholder="e.g. Swarajpuri, Gaya / Kakolat Rd, Nawada"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Wedding District</label>
                  <select
                    name="district"
                    id="enquiry-field-district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  >
                    <option value="Gaya">Gaya District</option>
                    <option value="Nawada">Nawada District</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Service Type Needed</label>
                  <input
                    type="text"
                    name="serviceType"
                    id="enquiry-field-service"
                    readOnly
                    value={formData.serviceType}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-amber-50/50 text-gray-500 outline-none cursor-not-allowed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Selected Package</label>
                  <select
                    name="packageSelection"
                    id="enquiry-field-package"
                    value={formData.packageSelection}
                    onChange={handleInputChange}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612]"
                  >
                    {vendor.packages.map((p, i) => (
                      <option key={i} value={p.name}>{p.name} ({p.price})</option>
                    ))}
                    <option value="Custom Consultation">Custom Negotiation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Special Requests / Message</label>
                <textarea
                  name="message"
                  id="enquiry-field-msg"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="e.g. Traditional Bihari folk Sangeet schedule or Ghee Litti catering guest requirements..."
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none focus:border-[#5C0612] resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                id="sumbit-enquiry-form"
                className="w-full bg-[#5C0612] hover:bg-[#800020] text-amber-50 py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition flex items-center justify-center space-x-2 cursor-pointer shadow"
              >
                <Send className="w-3.5 h-3.5 text-amber-400" />
                <span>Submit Lead to ShaadiMarket Support</span>
              </button>
            </form>
          )}
        </div>

        {/* Customer Reviews Section */}
        <div className="w-full lg:w-[480px] text-left space-y-6">
          <div className="bg-white rounded-2xl border border-amber-200/20 p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-serif-wedding font-bold text-[#5C0612]">Customer Testimonials & Reviews</h3>
              <div className="w-12 h-0.5 bg-[#D4AF37] mt-1"></div>
            </div>

            {/* List Reviews */}
            <div className="space-y-4 divide-y divide-amber-100 max-h-[380px] overflow-y-auto pr-2">
              {allReviews.map((rev) => (
                <div key={rev.id} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex md:items-center justify-between gap-1">
                    <div>
                      <h5 className="font-bold text-xs text-gray-950">{rev.userName}</h5>
                      <span className="text-[10px] text-gray-400 font-semibold">{rev.date}</span>
                    </div>
                    <div className="flex items-center space-x-0.5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s < rev.rating ? 'fill-amber-400 text-amber-500' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] sm:text-xs text-gray-600 italic">“{rev.comment}”</p>
                </div>
              ))}
            </div>

            {/* Add Review Panel */}
            <form onSubmit={handleReviewSubmit} className="pt-4 border-t border-amber-100 space-y-3.5">
              <span className="text-[11px] text-gray-500 uppercase tracking-widest font-black block">Post a Verified Review</span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  id="review-username-field"
                  value={newReview.userName}
                  onChange={(e) => setNewReview({ ...newReview, userName: e.target.value })}
                  placeholder="Your Name"
                  className="w-full text-xs p-2 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-950 focus:outline-none"
                />
                
                <select
                  id="review-rating-field"
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                  className="w-full text-xs p-2 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 outline-none cursor-pointer"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                  <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                  <option value={3}>⭐⭐⭐ (3 Stars)</option>
                  <option value={2}>⭐⭐ (2 Stars)</option>
                  <option value={1}>⭐ (1 Star)</option>
                </select>
              </div>

              <textarea
                required
                id="review-comment-field"
                rows={2}
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Share your wedding booking experience..."
                className="w-full text-xs p-2 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none resize-none"
              ></textarea>

              <button
                type="submit"
                id="submit-review-btn"
                className="bg-[#D4AF37] hover:bg-[#C59B27] text-[#5C0612] px-4 py-2 rounded-lg text-[11px] font-bold uppercase transition"
              >
                Post Review
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
