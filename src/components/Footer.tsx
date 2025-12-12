import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-brand-blue text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          
          {/* Contact Info */}
          <div>
            <div className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Let's Work Together</h2>
                <p className="text-gray-300">Get a quote for your business needs today.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <MapPin className="text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Factory Address</h4>
                  <p className="text-gray-400">
                    Industrial Zone 4, Plastics Blvd,<br />
                    Tehran Province, Iran
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Phone className="text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <p className="text-gray-400">+98 21 8888 9999</p>
                  <p className="text-gray-500 text-sm">Mon-Sat, 8am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Mail className="text-brand-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email</h4>
                  <p className="text-gray-400">sales@takzarfplastic.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/10 p-3 rounded-full hover:bg-brand-orange transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Form */}
          <div className="bg-white rounded-2xl p-8 text-gray-800 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-brand-blue">Request a Callback</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-gray-500">Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="Your Name" />
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase text-gray-500">Phone</label>
                    <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="Your Number" />
                </div>
              </div>
              <div className="space-y-1">
                 <label className="text-xs font-semibold uppercase text-gray-500">Email</label>
                 <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="john@company.com" />
              </div>
              <div className="space-y-1">
                 <label className="text-xs font-semibold uppercase text-gray-500">Message</label>
                 <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-orange" placeholder="Tell us about your requirements..."></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-orange text-white font-bold py-4 rounded-lg hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20">
                Send Request
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Takzarf Plastic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;