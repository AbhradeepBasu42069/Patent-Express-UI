import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = isLanding && !scrolled
    ? "bg-transparent"
    : "bg-[#0D1E3D] shadow-lg";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C49A28] to-[#E8C547] flex items-center justify-center shadow-md">
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-lg font-bold leading-none">P</span>
            </div>
            <div className="flex flex-col leading-none">
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-lg font-semibold tracking-tight">Patent</span>
              <span className="text-[#C49A28] text-xs font-medium tracking-widest uppercase">Express</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-white/80 hover:text-white text-sm transition-colors">Services</a>
            <a href="#process" className="text-white/80 hover:text-white text-sm transition-colors">How It Works</a>
            <a href="#pricing" className="text-white/80 hover:text-white text-sm transition-colors">Pricing</a>
            <a href="#faq" className="text-white/80 hover:text-white text-sm transition-colors">FAQ</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+18005551234" className="flex items-center gap-1.5 text-[#C49A28] text-sm hover:text-[#E8C547] transition-colors">
              <Phone size={14} />
              <span>1-800-555-1234</span>
            </a>
            <Link
              to="/start"
              className="px-5 py-2.5 bg-[#C49A28] hover:bg-[#E8C547] text-white text-sm font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Start Your Patent
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-1"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0D1E3D] border-t border-white/10 px-4 pb-6 pt-2 space-y-1">
          <a href="#services" onClick={() => setIsOpen(false)} className="block py-3 text-white/80 text-sm border-b border-white/5">Services</a>
          <a href="#process" onClick={() => setIsOpen(false)} className="block py-3 text-white/80 text-sm border-b border-white/5">How It Works</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="block py-3 text-white/80 text-sm border-b border-white/5">Pricing</a>
          <a href="#faq" onClick={() => setIsOpen(false)} className="block py-3 text-white/80 text-sm border-b border-white/5">FAQ</a>
          <div className="pt-4">
            <Link
              to="/start"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-5 py-3 bg-[#C49A28] text-white text-sm font-semibold rounded-lg"
            >
              Start Your Patent
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
