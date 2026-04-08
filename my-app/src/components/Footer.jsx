import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">Luxe</h2>
          <p className="text-sm leading-6">
            Your trusted e-commerce platform for high‑quality products and fast delivery. Shop smart, live better.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Products</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white cursor-pointer">Help Center</li>
            <li className="hover:text-white cursor-pointer">Returns</li>
            <li className="hover:text-white cursor-pointer">Shipping Info</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
          <p className="text-sm">Email: support@myshop.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>

          <div className="flex space-x-4 mt-4">
            <div className="w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center cursor-pointer">F</div>
            <div className="w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center cursor-pointer">I</div>
            <div className="w-9 h-9 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center cursor-pointer">T</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Luxe. All rights reserved.
      </div>
    </footer>
  );
}
