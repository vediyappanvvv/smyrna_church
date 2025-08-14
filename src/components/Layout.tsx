import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Church, Phone, MapPin, Youtube, Instagram } from "lucide-react";
import ChatWidget from "./ChatWidget";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/", current: location.pathname === "/" },
    { name: "About Us", href: "/about", current: location.pathname === "/about" },
    { name: "Services", href: "/services", current: location.pathname === "/services" },
    { name: "Gallery", href: "/gallery", current: location.pathname === "/gallery" },
    { name: "Contact", href: "/contact", current: location.pathname === "/contact" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="/assets/Smyrna_Logo.svg"
                alt="Smyrna Church"
                className="h-14 w-auto"
              />
              <span className="text-xl md:text-2xl font-bold text-gray-900 uppercase">
                Smyrna Church
              </span>
            </Link>

            {/* Navigation + Socials */}
            <div className="hidden md:flex flex-1 justify-end items-center space-x-10 pl-6">
              {/* Navigation */}
              <nav className="flex items-baseline space-x-3">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      item.current
                        ? "bg-blue-600 text-white"
                        : "text-gray-900 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Social Icons */}
              <div className="flex space-x-4">
                <a
                  href="https://www.youtube.com/@JEM_SmyrnaChurch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden ml-auto">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="bg-gray-100 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-50 rounded-lg mb-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                      item.current
                        ? "bg-blue-600 text-white"
                        : "text-gray-900 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile Social Icons */}
              <div className="flex justify-center space-x-4 pb-4">
                <a
                  href="https://www.youtube.com/@JEM_SmyrnaChurch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Youtube className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <Church className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold">Jungle Evangelical Mission</span>
              </div>
              <p className="text-gray-300 mb-4">
                தி ஜஙகிள் இவான்ஜிலிக்கல் மிஷன் - Building a community of faith,
                hope, and love in Tamil Nadu.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://www.youtube.com/@JEM_SmyrnaChurch"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-400 hover:text-red-300 transition-colors duration-200"
                >
                  <Youtube className="h-6 w-6" />
                </a>
                <a
                  href="https://www.instagram.com/jem_smyrnachurch/?igsh=eWlvNzFwdXozb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-pink-300 transition-colors duration-200"
                >
                  <Instagram className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span className="text-gray-300">99652 96436</span>
                </div>
                 <div className="flex items-center space-x-2">
            <a
              href="https://wa.me/7200204977"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:text-green-400 transition-colors duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="h-5 w-5"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.11.547 4.168 1.582 5.98L0 24l6.198-1.6A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.922 0-3.81-.5-5.463-1.45l-.39-.223-3.682.949.982-3.582-.254-.396A9.94 9.94 0 0 1 2 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm5.235-7.322c-.293-.147-1.733-.855-2.003-.951-.27-.097-.466-.146-.662.146-.197.293-.76.952-.93 1.148-.17.196-.342.22-.635.073-.293-.147-1.236-.455-2.356-1.45-.87-.774-1.457-1.73-1.627-2.023-.17-.293-.018-.451.128-.598.132-.131.293-.342.439-.512.146-.17.195-.293.293-.488.097-.195.049-.366-.024-.512-.073-.146-.662-1.6-.905-2.191-.239-.574-.481-.497-.662-.506-.17-.007-.366-.009-.562-.009s-.512.073-.78.366c-.268.293-1.024 1.003-1.024 2.448 0 1.445 1.049 2.843 1.193 3.039.146.195 2.066 3.157 5.012 4.426.701.302 1.249.482 1.675.618.703.224 1.344.192 1.85.116.564-.084 1.733-.707 1.979-1.39.244-.683.244-1.268.17-1.39-.073-.121-.268-.195-.562-.342z" />
              </svg>
            </a>
            <span className="text-gray-300">72002 04977</span>
          </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-20 w-auto" />
                  <span className="text-gray-300">
                      Arulnagar Garden,  Kannappa Nagar, Rathinapuri, Coimbatore  641027. Tamil Nadu. India.
                  </span>
                </div>
              </div>
            </div>

            {/* Service Times */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Service Times</h3>
              <div className="space-y-2 text-gray-300">
                <p>தெய்வீக ஆராதனை: ஞாயிறு காலை 7.00–9.00</p>
                <p>தினமும் அதிகாலை ஜெபம்: காலை 5.00–6.00</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700 text-center">
            <p className="text-gray-400">
              &copy; 2025 Smyrna Church  All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      <ChatWidget />
    </div>
  );
};

export default Layout;
