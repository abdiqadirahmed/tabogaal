import React, { useState, useEffect, useRef } from 'react';
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/#features' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'FAQ', href: '/#faq' },
  { name: 'About', href: '/#mission' },
];

export default function NavbarModern() {
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollYRef = useRef(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollYRef.current && currentScrollY > 150) {
        setShowNavbar(false);
      } else if (currentScrollY < 100 || currentScrollY < lastScrollYRef.current) {
        setShowNavbar(true);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transform transition-all duration-700 ease-in-out ${
        showNavbar ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between rounded-full bg-black/20 backdrop-blur-xl px-5 py-3 border border-white/13 transition-all duration-300">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Logo" className="h-12 w-12 object-contain" />
            <span className="bg-gradient-to-r from-[#6b5545] to-[#c8b4a0] bg-clip-text text-2xl md:text-3xl font-bold text-transparent">
              Tab Ogaal
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative group"
                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.href}
                  className="text-[#e6e1d7] font-medium transition-colors duration-200 hover:text-[#c8b4a0] flex items-center gap-1"
                >
                  {item.name}
                  {item.hasDropdown && <ChevronDown className="h-4 w-4" />}
                </Link>

                {item.hasDropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-2 w-48 rounded-lg bg-black/80 backdrop-blur-lg border border-white/10">
                    {item.dropdownItems.map((drop) => (
                      <Link
                        key={drop.name}
                        to={drop.href}
                        className="block px-4 py-2 text-[#e6e1d7] hover:bg-[#6b554520] transition-colors duration-200"
                      >
                        {drop.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop button */}
          <div className="hidden lg:flex">
            <Link
              to="/contact"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#6b5545] to-[#c8b4a0] text-black font-medium transition-shadow duration-200"
            >
              Let's Work
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-[#6b554520] transition"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-[#e6e1d7]" />
            ) : (
              <Menu className="h-6 w-6 text-[#e6e1d7]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-black/70 backdrop-blur-lg border-t border-white/10 rounded-b-2xl mx-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="block px-6 py-3 text-[#e6e1d7] font-medium hover:bg-[#6b554520] transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          <div className="px-6 py-4">
            <Link
              to="/contact"
              className="block w-full text-center px-4 py-2 rounded-full bg-gradient-to-r from-[#6b5545] to-[#c8b4a0] text-black font-medium transition-shadow duration-200"
              onClick={() => setMobileOpen(false)}
            >
              Let's Work
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
