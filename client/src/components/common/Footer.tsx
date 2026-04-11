import React from 'react';
import { Package, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-6 h-6 text-[#C9A84C]" />
              <span className="text-xl font-bold text-white">StoreHub</span>
            </div>
            <p className="text-sm">
              Your premier electronics marketplace for quality products and exceptional service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-[#C9A84C] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="hover:text-[#C9A84C] transition">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#C9A84C] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#C9A84C] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/products?category=Laptops" className="hover:text-[#C9A84C] transition">
                  Laptops
                </a>
              </li>
              <li>
                <a href="/products?category=Mobile%20Phones" className="hover:text-[#C9A84C] transition">
                  Mobile Phones
                </a>
              </li>
              <li>
                <a href="/products?category=Headphones" className="hover:text-[#C9A84C] transition">
                  Headphones
                </a>
              </li>
              <li>
                <a href="/products?category=Tablets" className="hover:text-[#C9A84C] transition">
                  Tablets
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <span>support@storehub.local</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <span>+20 2 XXXX XXXX</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-1 flex-shrink-0" />
                <span>Cairo, Egypt</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm">
            <p>&copy; 2026 StoreHub. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-[#C9A84C] transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-[#C9A84C] transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-[#C9A84C] transition">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
