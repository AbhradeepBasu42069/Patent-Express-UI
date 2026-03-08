import { Link } from "react-router";
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook, Shield } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#070F1E] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#C49A28] to-[#E8C547] flex items-center justify-center">
                <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-lg font-bold">P</span>
              </div>
              <div className="flex flex-col leading-none">
                <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-lg font-semibold">Patent</span>
                <span className="text-[#C49A28] text-xs font-medium tracking-widest uppercase">Express</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5">
              Trusted patent filing services for inventors, startups, and enterprises. Protecting innovations since 2008.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C49A28] flex items-center justify-center transition-colors">
                <Linkedin size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C49A28] flex items-center justify-center transition-colors">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#C49A28] flex items-center justify-center transition-colors">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {["Provisional Patent", "Utility Patent", "Design Patent", "PCT Application", "Patent Search", "Patent Strategy"].map(item => (
                <li key={item}><a href="#" className="text-sm hover:text-[#C49A28] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {["About Us", "Our Attorneys", "Case Studies", "Testimonials", "Blog", "Careers"].map(item => (
                <li key={item}><a href="#" className="text-sm hover:text-[#C49A28] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="mt-0.5 text-[#C49A28] shrink-0" />
                <span className="text-sm">1-800-555-1234<br /><span className="text-xs text-white/40">Mon–Fri, 9AM–6PM EST</span></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 text-[#C49A28] shrink-0" />
                <span className="text-sm">hello@patentexpress.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 text-[#C49A28] shrink-0" />
                <span className="text-sm">1250 Broadway, Suite 36<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust bar */}
        <div className="py-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-6">
          {["USPTO Registered", "ABA Member", "Secure SSL", "BBB Accredited"].map(trust => (
            <div key={trust} className="flex items-center gap-1.5">
              <Shield size={12} className="text-[#C49A28]" />
              <span className="text-xs text-white/50">{trust}</span>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">© 2026 Patent Express, Inc. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
