import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    district: 'Gaya',
    subject: 'General Info',
    message: ''
  });

  const [contactSubmitted, setContactSubmitted] = useState(false);

  const [recentMessages, setRecentMessages] = useState<any[]>(() => {
    return JSON.parse(localStorage.getItem('shaadimarket_contact_messages') || '[]');
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert('Please fill out Name, Phone, and Message.');
      return;
    }

    const newMessage = {
      id: 'msg_' + Date.now(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      district: formData.district,
      subject: formData.subject,
      message: formData.message,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newMessage, ...recentMessages];
    setRecentMessages(updated);
    localStorage.setItem('shaadimarket_contact_messages', JSON.stringify(updated));

    setContactSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      district: 'Gaya',
      subject: 'General Info',
      message: ''
    });
  };

  return (
    <div id="contact-us-page" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16 space-y-12 text-left">
      
      {/* Title */}
      <div className="space-y-2 border-b border-amber-200/20 pb-6 text-left">
        <span className="text-xs uppercase tracking-[0.25em] font-black text-[#5C0612] block">Continuous Helpdesk support</span>
        <h2 className="text-3.5xl font-serif-wedding font-black text-[#5C0612] tracking-wide">
          Reach ShaadiMarket Support
        </h2>
        <p className="text-xs text-gray-500 max-w-xl font-medium">
          Got questions about listing your banquet lawn, or need urgent backup options in Gaya or Nawada? Our response team is at your command.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Contact Form Block */}
        <div className="flex-1 bg-white rounded-2xl border border-amber-200/25 p-6 sm:p-8 shadow-sm text-left">
          <h3 className="font-serif-wedding font-bold text-[#5C0612] text-lg mb-4">Send An Urgent Message</h3>
          
          {contactSubmitted ? (
            <div id="contact-success-msg" className="bg-amber-50 rounded-xl p-8 text-center space-y-3.5">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-serif-wedding font-bold text-lg text-[#5C0612]">Message Sent!</h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                Thank you. Your request is registered inside ShaadiMarket’s local helpdesk logs. Our manager will connect with you shortly on WhatsApp.
              </p>
              <button
                onClick={() => setContactSubmitted(false)}
                className="text-xs font-bold text-[#5C0612] uppercase tracking-wider underline cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none"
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
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none"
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
                  <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Select District</label>
                  <select
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none"
                  >
                    <option value="Gaya">Gaya District</option>
                    <option value="Nawada">Nawada District</option>
                    <option value="Other">Other Bihar District</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Reason For Writing</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-[#5C0612] font-semibold outline-none cursor-pointer"
                >
                  <option value="General Info">General Service Questions</option>
                  <option value="Vendor Listing">List My Venue / Service on marketplace</option>
                  <option value="Urgent Backup">Emergency Backup Vendor Request</option>
                  <option value="Sweets Order">Bulk Gift Hampers / Sweets order</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-gray-500 font-bold uppercase tracking-wider">Your Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Describe your wedding date, venue style, or any vendor dispute issues..."
                  className="w-full text-xs p-2.5 border border-amber-100 rounded-lg bg-[#FCFBF7] text-gray-955 focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#5C0612] hover:bg-[#800020] text-[#FCFBF7] py-3 rounded-lg font-bold text-xs uppercase tracking-widest transition flex items-center justify-center space-x-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5 text-amber-300" />
                <span>Transmit message</span>
              </button>
            </form>
          )}
        </div>

        {/* Support coordinates blocks */}
        <div className="w-full lg:w-[400px] flex flex-col justify-between space-y-6">
          <div className="bg-white rounded-2xl border border-amber-200/20 p-6 shadow-sm space-y-6 text-left">
            <div>
              <h4 className="font-serif-wedding font-bold text-[#5C0612] text-lg">Support Channels</h4>
              <div className="w-12 h-0.5 bg-[#D4AF37] mt-1"></div>
            </div>

            <div className="space-y-4">
              <a href="tel:+917667845540" className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-neutral-50 transition">
                <Phone className="w-5 h-5 text-[#5C0612] mt-1 shrink-0" />
                <div>
                  <h6 className="font-serif-wedding font-bold text-sm text-[#5C0612]">Gaya Hotline</h6>
                  <p className="text-xs text-gray-500">+91 7667845540</p>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Mon-Sun (9 AM to 9 PM)</span>
                </div>
              </a>

              <a href="https://wa.me/917667845540" target="_blank" rel="noreferrer" className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-neutral-50 transition">
                <MessageSquare className="w-5 h-5 text-green-600 mt-1 shrink-0" />
                <div>
                  <h6 className="font-serif-wedding font-bold text-sm text-green-700">WhatsApp Concierge</h6>
                  <p className="text-xs text-gray-500">+91 7667845540</p>
                  <span className="text-[10px] text-gray-400 font-semibold text-green-600 uppercase tracking-widest">Always Active</span>
                </div>
              </a>

              <a href="mailto:support@shaadimarket.in" className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-neutral-50 transition">
                <Mail className="w-5 h-5 text-amber-600 mt-1 shrink-0" />
                <div>
                  <h6 className="font-serif-wedding font-bold text-sm text-amber-800">Mail Dispatcher</h6>
                  <p className="text-xs text-gray-500">support@shaadimarket.in</p>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Fast Response</span>
                </div>
              </a>

              <div className="flex items-start space-x-3.5 p-3 rounded-lg">
                <MapPin className="w-5 h-5 text-gray-600 mt-1 shrink-0" />
                <div>
                  <h6 className="font-serif-wedding font-bold text-sm text-gray-800">Support Base Office</h6>
                  <p className="text-xs text-gray-500">Swarajpuri road, near Gandhi Maidan, Gaya town, Bihar, 823001</p>
                </div>
              </div>
            </div>
          </div>

          {/* Persistent messages list in localStorage */}
          {recentMessages.length > 0 && (
            <div className="bg-[#FCFBF7] rounded-2xl border border-amber-200 p-5 space-y-4 text-left">
              <span className="font-serif-wedding font-bold text-xs text-[#5C0612] uppercase tracking-wider flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1" /> Active Message Logs ({recentMessages.length})
              </span>
              <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
                {recentMessages.map((msg, idx) => (
                  <div key={msg.id || idx} className="p-3 bg-white rounded-lg border border-amber-100 text-[11px] leading-relaxed relative">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-gray-900">{msg.name}</span>
                      <span className="text-gray-400 font-semibold">{msg.date}</span>
                    </div>
                    <span className="text-[#5C0612] font-semibold uppercase text-[9px] tracking-wider block">{msg.subject}</span>
                    <p className="text-gray-650 italic mt-1 line-clamp-2">“{msg.message}”</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
