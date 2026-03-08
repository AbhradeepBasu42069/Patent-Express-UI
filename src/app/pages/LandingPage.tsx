import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ArrowRight, CheckCircle, Shield, Clock, Award, Users,
  Star, ChevronDown, ChevronUp, Lightbulb, FileText,
  Search, Gavel, TrendingUp, Globe, Phone, Zap
} from "lucide-react";

const heroImage = "https://images.unsplash.com/photo-1770632067799-b3081fcd93d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbm5vdmF0aW9uJTIwdGVjaG5vbG9neSUyMGludmVudGlvbiUyMGxpZ2h0YnVsYnxlbnwxfHx8fDE3NzI5NTIxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080";
const lawyerImage = "https://images.unsplash.com/photo-1596574027151-2ce81d85af3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRvcm5leSUyMGxhd3llciUyMG9mZmljZSUyMHByb2Zlc3Npb25hbCUyMG1lZXRpbmd8ZW58MXx8fHwxNzcyOTUyMTk0fDA&ixlib=rb-4.1.0&q=80&w=1080";
const patentDocImage = "https://images.unsplash.com/photo-1632597294840-73a8ae53cbab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXRlbnQlMjBkb2N1bWVudCUyMFVTUFRPJTIwZmlsaW5nJTIwY2VydGlmaWNhdGV8ZW58MXx8fHwxNzcyOTUyMTk3fDA&ixlib=rb-4.1.0&q=80&w=1080";

const faqs = [
  {
    q: "What is a provisional patent application?",
    a: "A provisional patent application establishes a filing date with the USPTO and gives you 12 months of 'patent pending' status. It's faster and less expensive than a full utility patent, and it's the ideal first step for most inventors.",
  },
  {
    q: "How long does the patent filing process take?",
    a: "Provisional patents can be filed in as little as 7 business days. Full utility patent applications take 3–4 weeks to prepare and typically 18–24 months to be examined by the USPTO.",
  },
  {
    q: "Do I need a patent attorney to file a patent?",
    a: "While it's legally possible to file on your own, working with a registered patent attorney dramatically improves your chances of success. Our team of USPTO-registered attorneys handles the entire process for you.",
  },
  {
    q: "What types of inventions can be patented?",
    a: "Almost any novel, non-obvious, and useful invention can be patented — including software, mechanical devices, chemical compositions, biological innovations, ornamental designs, and business methods.",
  },
  {
    q: "How much does a patent cost?",
    a: "Our provisional patent packages start at $799. Full utility patents start at $2,499, which includes attorney fees and USPTO filing fees. We offer transparent, all-inclusive pricing with no hidden charges.",
  },
  {
    q: "Can I file internationally?",
    a: "Yes. Through the Patent Cooperation Treaty (PCT), we can file international applications that protect your invention in over 150 countries. Our team handles both domestic and international filings.",
  },
];

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Founder, NovaTech Labs",
    text: "Patent Express made the entire filing process seamless. Their attorneys were thorough, the communication was excellent, and we had our provisional patent filed in under a week.",
    stars: 5,
    avatar: "MC",
  },
  {
    name: "Sarah Whitfield",
    role: "Independent Inventor",
    text: "I had no idea how complex patent law was until I tried doing it myself. Patent Express handled everything professionally, and I now have a granted utility patent protecting my product.",
    stars: 5,
    avatar: "SW",
  },
  {
    name: "Dr. James Okonkwo",
    role: "Biotech Researcher",
    text: "Outstanding service. The team understood the technical complexity of my biotech invention and prepared an exceptionally strong application. Highly recommended.",
    stars: 5,
    avatar: "JO",
  },
];

const services = [
  {
    icon: <FileText className="w-6 h-6 text-[#C49A28]" />,
    title: "Provisional Patent",
    desc: "Secure your filing date quickly and cost-effectively. Get 12 months of 'patent pending' status while you develop your product.",
    price: "From $799",
    highlight: false,
  },
  {
    icon: <Gavel className="w-6 h-6 text-white" />,
    title: "Utility Patent",
    desc: "Full legal protection for your invention's function and structure. Our attorneys draft comprehensive claims to maximize your IP protection.",
    price: "From $2,499",
    highlight: true,
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-[#C49A28]" />,
    title: "Design Patent",
    desc: "Protect the unique ornamental appearance of your product. Ideal for consumer goods, packaging, UI/UX designs, and more.",
    price: "From $1,499",
    highlight: false,
  },
  {
    icon: <Globe className="w-6 h-6 text-[#C49A28]" />,
    title: "PCT International",
    desc: "Extend protection to 150+ countries through the Patent Cooperation Treaty. Protect your global market position.",
    price: "From $3,999",
    highlight: false,
  },
];

const steps = [
  { icon: <Lightbulb className="w-7 h-7 text-[#C49A28]" />, num: "01", title: "Describe Your Invention", desc: "Complete our simple intake form — no legal jargon required. Tell us what your invention does in plain language." },
  { icon: <Search className="w-7 h-7 text-[#C49A28]" />, num: "02", title: "Prior Art Search", desc: "Our experts conduct a thorough USPTO search to evaluate patentability and identify any conflicting prior art." },
  { icon: <FileText className="w-7 h-7 text-[#C49A28]" />, num: "03", title: "Application Drafted", desc: "A registered patent attorney drafts your application with precise claims tailored to maximize the scope of protection." },
  { icon: <Shield className="w-7 h-7 text-[#C49A28]" />, num: "04", title: "Filed & Protected", desc: "We file your application with the USPTO. You receive an official filing receipt and we track your application status." },
];

const stats = [
  { num: "15,000+", label: "Patents Filed" },
  { num: "98%", label: "Client Satisfaction" },
  { num: "17 Years", label: "Of Experience" },
  { num: "150+", label: "Countries Covered" },
];

export function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", inventionType: "" });
  const navigate = useNavigate();

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/start", { state: { prefill: formData } });
  };

  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-screen flex items-center"
        style={{
          background: "linear-gradient(135deg, #0A1628 0%, #0D1E3D 45%, #112347 100%)",
        }}
      >
        {/* Background image overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Subtle geometric pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, #C49A28 0%, transparent 50%), radial-gradient(circle at 80% 20%, #4A90D9 0%, transparent 50%)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C49A28]/15 border border-[#C49A28]/30 mb-6">
                <Zap size={13} className="text-[#C49A28]" />
                <span className="text-[#C49A28] text-xs font-medium tracking-wide">USPTO Registered Patent Attorneys</span>
              </div>

              <h1
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.15 }}
                className="text-white mb-5"
              >
                Protect Your{" "}
                <span style={{ background: "linear-gradient(135deg, #C49A28, #F0D060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Innovation
                </span>{" "}
                with Expert Patent Filing
              </h1>

              <p className="text-white/65 text-lg leading-relaxed mb-8 max-w-xl">
                Patent Express connects inventors and businesses with top-tier USPTO-registered patent attorneys who handle every step of the filing process — from prior art search to final grant.
              </p>

              <div className="flex flex-wrap gap-5 mb-10">
                {["No hidden fees", "Fast 7-day turnaround", "Full attorney support"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#C49A28] shrink-0" />
                    <span className="text-white/75 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/start"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-white font-semibold shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
                  style={{ background: "linear-gradient(135deg, #C49A28 0%, #E8C547 100%)" }}
                >
                  Start Your Patent Application
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="#process"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-white border border-white/25 hover:bg-white/10 font-semibold transition-all duration-200"
                >
                  Learn How It Works
                </a>
              </div>
            </div>

            {/* Right: Lead gen form */}
            <div className="bg-white rounded-2xl shadow-2xl p-7 lg:p-8">
              <h2 className="text-[#0D1E3D] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem" }}>
                Get a Free Consultation
              </h2>
              <p className="text-gray-500 text-sm mb-6">Tell us about your invention and we'll guide you through the next steps.</p>
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5">Type of Patent Needed</label>
                  <select
                    value={formData.inventionType}
                    onChange={e => setFormData(p => ({ ...p, inventionType: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  >
                    <option value="">Select a patent type...</option>
                    <option>Provisional Patent</option>
                    <option>Utility Patent</option>
                    <option>Design Patent</option>
                    <option>PCT International</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"
                  style={{ background: "linear-gradient(135deg, #0D1E3D 0%, #1A3264 100%)" }}
                >
                  Get My Free Consultation →
                </button>
              </form>
              <p className="text-center text-gray-400 text-xs mt-4">
                🔒 Your information is secure. We never sell your data.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
          <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white/20 rounded" />
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="bg-[#0D1E3D] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map(stat => (
              <div key={stat.label} className="py-4 border-r border-white/10 last:border-0">
                <div
                  style={{ fontFamily: "'Playfair Display', serif", background: "linear-gradient(135deg, #C49A28, #E8C547)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontSize: "2.2rem", fontWeight: 700 }}
                >
                  {stat.num}
                </div>
                <div className="text-white/50 text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="services" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/10 border border-[#C49A28]/20 mb-4">
              <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">Our Services</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.5rem)", color: "#0D1E3D" }}>
              Comprehensive Patent Protection
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-base">
              From your first idea to an internationally protected patent — we offer end-to-end intellectual property services backed by expert attorneys.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(svc => (
              <div
                key={svc.title}
                className={`relative rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${svc.highlight
                  ? "bg-[#0D1E3D] text-white shadow-lg ring-2 ring-[#C49A28]/50"
                  : "bg-white text-[#0D1E3D] shadow-md hover:ring-1 hover:ring-[#C49A28]/30"
                  }`}
              >
                {svc.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#C49A28] rounded-full">
                    <span className="text-white text-xs font-semibold">Most Popular</span>
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${svc.highlight ? "bg-white/10" : "bg-[#0D1E3D]/5"}`}>
                  {svc.icon}
                </div>
                <h3 className={`text-base font-semibold mb-2 ${svc.highlight ? "text-white" : "text-[#0D1E3D]"}`}>{svc.title}</h3>
                <p className={`text-sm leading-relaxed mb-4 ${svc.highlight ? "text-white/65" : "text-gray-500"}`}>{svc.desc}</p>
                <div className={`text-sm font-semibold ${svc.highlight ? "text-[#C49A28]" : "text-[#C49A28]"}`}>{svc.price}</div>
                <Link
                  to="/start"
                  className={`mt-4 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${svc.highlight
                    ? "bg-[#C49A28] text-white hover:bg-[#E8C547]"
                    : "border border-[#0D1E3D]/20 text-[#0D1E3D] hover:bg-[#0D1E3D] hover:text-white"
                    }`}
                >
                  Get Started <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="process" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src={lawyerImage} alt="Patent attorney at work" className="w-full h-80 lg:h-full object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl px-6 py-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C49A28]/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-[#C49A28]" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0D1E3D]">USPTO Registered</div>
                    <div className="text-xs text-gray-400">All attorneys certified</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/10 border border-[#C49A28]/20 mb-4">
                <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">The Process</span>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", color: "#0D1E3D" }} className="mb-4">
                How Patent Express Works
              </h2>
              <p className="text-gray-500 mb-10">
                Our streamlined 4-step process gets your invention protected quickly and confidently, with full attorney oversight at every stage.
              </p>

              <div className="space-y-8">
                {steps.map((step, i) => (
                  <div key={step.num} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-xl bg-[#0D1E3D]/5 flex items-center justify-center shrink-0">
                        {step.icon}
                      </div>
                      {i < steps.length - 1 && <div className="w-px h-8 bg-[#C49A28]/20 mt-2" />}
                    </div>
                    <div className="pt-1 pb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#C49A28] text-xs font-bold tracking-widest">{step.num}</span>
                        <h4 className="text-[#0D1E3D] font-semibold">{step.title}</h4>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/start"
                className="inline-flex items-center gap-2 mt-10 px-7 py-4 rounded-xl text-white font-semibold shadow-lg transition-all hover:scale-[1.02]"
                style={{ background: "linear-gradient(135deg, #C49A28 0%, #E8C547 100%)" }}
              >
                Begin the Process <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="py-24 bg-[#0D1E3D]" style={{ backgroundImage: "radial-gradient(ellipse at top right, #1A3264 0%, #0D1E3D 60%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/15 border border-[#C49A28]/30 mb-4">
              <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">Why Patent Express</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }} className="text-white mb-3">
              The Smart Choice for Inventors
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">
              We combine legal expertise with technology to make patent filing accessible, affordable, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Shield className="w-6 h-6 text-[#C49A28]" />, title: "USPTO-Registered Attorneys", desc: "Every application is prepared and reviewed by a licensed patent attorney — not a paralegal or AI template." },
              { icon: <Clock className="w-6 h-6 text-[#C49A28]" />, title: "Fast 7-Day Filing", desc: "Our streamlined process means your provisional patent can be filed in as little as 7 business days." },
              { icon: <TrendingUp className="w-6 h-6 text-[#C49A28]" />, title: "Stronger Patent Claims", desc: "We write broad, defensible claims that provide maximum protection against competitors and infringers." },
              { icon: <Users className="w-6 h-6 text-[#C49A28]" />, title: "Dedicated Support Team", desc: "A dedicated case manager guides you throughout the entire process and answers your questions promptly." },
              { icon: <Award className="w-6 h-6 text-[#C49A28]" />, title: "Transparent Pricing", desc: "All-inclusive pricing with no hidden fees. You'll always know exactly what you're paying and why." },
              { icon: <Globe className="w-6 h-6 text-[#C49A28]" />, title: "Global IP Coverage", desc: "From U.S. to international PCT filings, we protect your invention in all major global markets." },
            ].map(item => (
              <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-[#C49A28]/10 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/10 border border-[#C49A28]/20 mb-4">
              <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">Client Stories</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.5rem)", color: "#0D1E3D" }}>
              Trusted by Inventors Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white rounded-2xl p-7 shadow-md border border-gray-100 hover:shadow-lg transition-shadow flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={15} className="fill-[#C49A28] text-[#C49A28]" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0D1E3D] flex items-center justify-center">
                    <span className="text-white text-xs font-semibold">{t.avatar}</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#0D1E3D]">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/10 border border-[#C49A28]/20 mb-4">
              <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">Pricing</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.5rem)", color: "#0D1E3D" }}>
              Simple, All-Inclusive Pricing
            </h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">Attorney fees, USPTO fees, and all filing costs are included. No surprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                name: "Provisional",
                price: "$799",
                desc: "Perfect for securing your filing date fast",
                features: ["12-month patent pending status", "USPTO filing included", "Attorney-reviewed application", "Prior art search", "Dedicated case manager", "1 revision included"],
                cta: "Get Started",
                highlighted: false,
              },
              {
                name: "Utility",
                price: "$2,499",
                desc: "Full protection for your invention's function",
                features: ["Full utility patent application", "USPTO filing fees included", "Comprehensive prior art search", "Multiple attorney reviews", "Claim drafting & prosecution", "Unlimited revisions"],
                cta: "Most Popular",
                highlighted: true,
              },
              {
                name: "Design",
                price: "$1,499",
                desc: "Protect the unique look of your product",
                features: ["Design patent application", "USPTO filing fees included", "Attorney-reviewed drawings", "Prior art search", "Dedicated case manager", "1 revision included"],
                cta: "Get Started",
                highlighted: false,
              },
            ].map(plan => (
              <div
                key={plan.name}
                className={`rounded-2xl p-7 border transition-all hover:shadow-xl ${plan.highlighted
                  ? "bg-[#0D1E3D] border-[#C49A28]/40 shadow-lg"
                  : "bg-white border-gray-200 shadow-md"
                  }`}
              >
                <div className={`text-sm font-semibold mb-1 ${plan.highlighted ? "text-[#C49A28]" : "text-gray-500"}`}>{plan.name} Patent</div>
                <div className={`mb-1 ${plan.highlighted ? "text-white" : "text-[#0D1E3D]"}`} style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700 }}>{plan.price}</div>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-white/50" : "text-gray-400"}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-7">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-[#C49A28] shrink-0" />
                      <span className={`text-sm ${plan.highlighted ? "text-white/70" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/start"
                  className={`block text-center py-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] ${plan.highlighted
                    ? "bg-[#C49A28] text-white hover:bg-[#E8C547]"
                    : "bg-[#0D1E3D] text-white hover:bg-[#1A3264]"
                    }`}
                >
                  {plan.highlighted ? "Start Now →" : "Get Started →"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C49A28]/10 border border-[#C49A28]/20 mb-4">
              <span className="text-[#C49A28] text-xs font-semibold tracking-wide uppercase">FAQ</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 3vw, 2.5rem)", color: "#0D1E3D" }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-[#0D1E3D] font-medium text-sm pr-4">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp size={18} className="text-[#C49A28] shrink-0" />
                    : <ChevronDown size={18} className="text-gray-400 shrink-0" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, #0D1E3D 0%, #1A3264 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }} className="text-white mb-4">
            Ready to Protect Your Invention?
          </h2>
          <p className="text-white/55 text-lg mb-8 max-w-xl mx-auto">
            Start your patent application today. Our team of expert attorneys is ready to help you secure your intellectual property.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/start"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-semibold shadow-lg transition-all hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg, #C49A28 0%, #E8C547 100%)" }}
            >
              Start Your Application <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+18005551234"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white border border-white/25 hover:bg-white/10 font-semibold transition-all"
            >
              <Phone size={16} /> Call Us Free
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
