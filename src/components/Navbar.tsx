import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Globe } from "lucide-react";
import type { NavItem } from "../types";

const navItems: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/takzarf-new.png"
            alt="Takzarf Logo"
            className="h-10 md:h-12 w-auto object-contain"
          />
          <div
            className={`flex flex-col leading-none ${
              isScrolled ? "text-brand-blue" : "text-white"
            }`}
          >
            <span className="font-bold text-xl tracking-tight uppercase">
              Takzarf
            </span>
            <span
              className={`text-[10px] tracking-widest font-light opacity-80`}
            >
              Plastic
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-brand-orange ${
                isScrolled ? "text-brand-blue" : "text-white/90"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-brand-orange text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-transform hover:scale-105 shadow-lg shadow-orange-500/30"
          >
            Get a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-orange"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X size={28} />
          ) : (
            <Menu
              size={28}
              className={isScrolled ? "text-brand-blue" : "text-white"}
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-brand-blue font-medium py-2 border-b border-gray-50 hover:text-brand-orange"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100">
            <button className="flex items-center gap-2 text-gray-600">
              <Globe size={18} />
              <span className="text-sm">EN</span>
            </button>
            <button className="flex items-center gap-2 text-gray-600">
              <Phone size={18} />
              <span className="text-sm">+98 21 1234 5678</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
