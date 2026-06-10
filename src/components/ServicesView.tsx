import React, { useState } from 'react';
import { Send, Check, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/mockData';

interface ServicesViewProps {
  onNavigate: (page: string, params?: any) => void;
}

export default function ServicesView({ onNavigate }: ServicesViewProps) {
  const [consultationSubmitted, setConsultationSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    weddingDate: '',
    district: 'Gaya',
    servicesNeeded: [] as string[],
    message: ''
  });

  const handleCheckboxChange = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.servicesNeeded.includes(serviceName);
      if (exists) {
        return {
          ...prev,
          servicesNeeded: prev.servicesNeeded.filter((s) => s !== serviceName)
        };
      } else {
        return {
          ...prev,
          servicesNeeded: [...prev.servicesNeeded, serviceName]
        };
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.weddingDate) {
      alert('Please fill out Name, Phone, and Wedding Date.');
      return;
    }

    // Save general consultation request in localStorage
    const savedEnquiries = JSON.parse(localStorage.getItem('shaadimarket_enquiries') || '[]');
    const newEnquiry = {
      id: 'enq_gen_' + Date.now(),
      type: 'General',
      targetName: 'General Consultation Planner',
      userName: formData.name,
      phone: formData.phone,
      email: '',
      weddingDate: formData.weddingDate,
      venue: 'To be consulted',
      district: formData.district,
      serviceType: formData.servicesNeeded.join(', ') || 'Various Services',
      message: formData.message,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    savedEnquiries.unshift(newEnquiry);
    localStorage.setItem('shaadimarket_enquiries', JSON.stringify(savedEnquiries));

    setConsultationSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      weddingDate: '',
      district: 'Gaya',
      servicesNeeded: [],
      message: ''
    });
  };

  return (
    <div id="services-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12 text-left">
      
      {/* Title block */}
      <div className="space-y-2 border-b border-amber-200/20 pb-6 text-left">
        <span className="text-xs uppercase tracking-[0.25em] font-black text-[#5C0612] block">Local Experience Excellence</span>
        <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          Our Specialised Wedding Services
        </h2>
        <p className="text-xs text-gray-500 max-w-xl font-medium">
          Whether you need a grand air-conditioned banquet lawn in Bodhgaya or a savory Litti Chokha banquet setup in Nawada town, we connect you to certified supervisors.
        </p>
      </div>

      {/* Services Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((srv) => (
          <div
            key={srv.id}
            id={`service-card-item-${srv.id}`}
            className="bg-white rounded-xl border border-amber-200/20 overflow-hidden shadow-sm flex flex-col justify-between h-full group"
          >
            <div className="h-44 relative overflow-hidden bg-neutral-100">
              <img src={srv.image} alt={srv.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
              <h4 className="absolute bottom-3 left-4 font-serif-wedding font-bold text-lg text-white">
                {srv.name}
              </h4>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between text-left space-y-4">
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {srv.description}
              </p>

              <button
                id={`browse-vendor-category-${srv.id}`}
                onClick={() => {
                  onNavigate('vendors', { category: srv.name });
                }}
                className="w-full bg-amber-50 hover:bg-[#5C0612] text-[#5C0612] hover:text-white border border-[#5C0612]/30 hover:border-transparent py-2 rounded text-[11px] font-bold uppercase transition"
              >
                Find {srv.name} Vendors
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Two block consult form + guarantees */}
      <div className="flex flex-col lg:flex-row gap-8 pt-6">
        
        {/* consultation form */}
        <div id="services-consultation" className="flex-1 text-left bg-[#FCFBF7] rounded-2xl border border-amber-200/30 p-6 sm:p-8 shadow-sm">
          <div className="space-y-1 mb-6">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest flex items-center">
              <Sparkles className="w-4 h-4 mr-1 text-[#D4AF37]" /> Free Wedding Planner Call
            </span>
            <h3 className="text-xl sm:text-2xl font-serif-wedding font-bold text-[#5C0612]">Custom Matchmaker Request</h3>
            <p className="text-xs text-gray-500">Stuck or overloaded with planning? Share your wedding date and services required—we’ll send you a curated spreadsheet on WhatsApp.</p>
          </div>

          {consultationSubmitted ? (
            <div className="bg-amber-50 rounded-xl p-8 text-center space-y-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612]">Consultation Registered!</h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">Your details are logged. Our specialist in Gaya/Nawada is matching your dates and will ping you on WhatsApp.</p>
              <button onClick={() => setConsultationSubmitted(false)} className="text-xs text-[#5C0612] font-black underline">Send another request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="10 digit number"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Wedding Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">District Area</label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-white focus:outline-none"
                  >
                    <option value="Gaya">Gaya</option>
                    <option value="Nawada">Nawada</option>
                    <option value="Both">Both areas</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Check Services Needed</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SERVICES.map((s) => (
                    <label key={s.id} className="flex items-center space-x-2 text-xs text-gray-700 cursor-pointer hover:text-[#5C0612]">
                      <input
                        type="checkbox"
                        checked={formData.servicesNeeded.includes(s.name)}
                        onChange={() => handleCheckboxChange(s.name)}
                        className="rounded accent-[#5C0612]"
                      />
                      <span>{s.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Anything else we should know?</label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="e.g. Budget limitations or specific venues requested..."
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-white focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#5C0612] hover:bg-[#800020] text-amber-50 py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition flex items-center justify-center space-x-2 shadow cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>Submit Planner Request</span>
              </button>
            </form>
          )}
        </div>

        {/* Guarantees sidebar */}
        <div className="w-full lg:w-[400px] text-left space-y-6 bg-white rounded-2xl border border-amber-200/20 p-6 shadow-sm">
          <div>
            <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">Our Local Assurances</h4>
            <div className="w-12 h-0.5 bg-[#D4AF37] mt-1"></div>
          </div>

          <div className="space-y-5">
            <div className="space-y-1">
              <h5 className="font-serif-wedding font-bold text-[#5C0612] text-sm flex items-center">
                <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-2"></span> No Hidden Fees
              </h5>
              <p className="text-xs text-gray-500 leading-relaxed">We connect marriage hosts and local vendors directly. Our pricing catalogs are 100% transparent and direct values from operators.</p>
            </div>

            <div className="space-y-1">
              <h5 className="font-serif-wedding font-bold text-[#5C0612] text-sm flex items-center">
                <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-2"></span> Handled by Area Mentors
              </h5>
              <p className="text-xs text-gray-500 leading-relaxed">Our wedding leaders have decades of collective experience resolving local transport coordinates and bridal timelines in Gaya and Nawada.</p>
            </div>

            <div className="space-y-1">
              <h5 className="font-serif-wedding font-bold text-[#5C0612] text-sm flex items-center">
                <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-2"></span> Quick Backup Support
              </h5>
              <p className="text-xs text-gray-500 leading-relaxed">If there is any emergency on your sangeet or wedding day, our helpline coordinator facilitates replacement solutions inside 1 hour.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
