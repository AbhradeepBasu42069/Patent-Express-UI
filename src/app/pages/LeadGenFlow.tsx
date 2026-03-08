import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowRight, ArrowLeft, CheckCircle, FileText, Lightbulb,
  Gavel, Globe, User, Mail, Phone, Building, ChevronRight,
  Shield, Clock, Star, Lock
} from "lucide-react";

const PATENT_TYPES = [
  {
    id: "provisional",
    icon: <FileText className="w-7 h-7" />,
    title: "Provisional Patent",
    subtitle: "Best for early-stage inventors",
    desc: "Secure your filing date and achieve 'patent pending' status within days. Gives you 12 months to develop and refine your invention.",
    price: "$799",
    turnaround: "7 business days",
  },
  {
    id: "utility",
    icon: <Gavel className="w-7 h-7" />,
    title: "Utility Patent",
    subtitle: "Full legal protection",
    desc: "Comprehensive protection for the functional aspects of your invention. Our attorneys draft broad, defensible claims.",
    price: "$2,499",
    turnaround: "3–4 weeks",
    popular: true,
  },
  {
    id: "design",
    icon: <Lightbulb className="w-7 h-7" />,
    title: "Design Patent",
    subtitle: "Protect the look & feel",
    desc: "Protect the unique ornamental design of your product. Ideal for consumer goods, electronics, packaging, and UI/UX.",
    price: "$1,499",
    turnaround: "2–3 weeks",
  },
  {
    id: "pct",
    icon: <Globe className="w-7 h-7" />,
    title: "PCT International",
    subtitle: "Global protection",
    desc: "Extend your patent protection to 150+ countries through the Patent Cooperation Treaty. Secure global markets.",
    price: "$3,999",
    turnaround: "4–6 weeks",
  },
];

const INDUSTRIES = [
  "Software & Technology", "Medical Devices & Healthcare", "Consumer Products",
  "Mechanical Engineering", "Biotechnology & Life Sciences", "Electronics & Hardware",
  "Food & Beverage", "Automotive & Transportation", "Energy & Clean Tech",
  "Financial Technology", "Agriculture", "Other",
];

interface FormData {
  patentType: string;
  inventionName: string;
  inventionDescription: string;
  industry: string;
  hasPrototype: string;
  isPreviouslyDisclosed: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  timeline: string;
  additionalNotes: string;
}

const STEPS = [
  { num: 1, label: "Patent Type" },
  { num: 2, label: "Your Invention" },
  { num: 3, label: "Your Details" },
  { num: 4, label: "Review" },
];

export function LeadGenFlow() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefill = (location.state as any)?.prefill || {};

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    patentType: prefill.inventionType?.toLowerCase().replace(" patent", "") || "",
    inventionName: "",
    inventionDescription: "",
    industry: "",
    hasPrototype: "",
    isPreviouslyDisclosed: "",
    firstName: prefill.name?.split(" ")[0] || "",
    lastName: prefill.name?.split(" ").slice(1).join(" ") || "",
    email: prefill.email || "",
    phone: prefill.phone || "",
    company: "",
    timeline: "",
    additionalNotes: "",
  });

  const set = (field: keyof FormData, val: string) =>
    setForm(p => ({ ...p, [field]: val }));

  const canNext = () => {
    if (step === 1) return !!form.patentType;
    if (step === 2) return !!form.inventionName && !!form.inventionDescription && !!form.industry;
    if (step === 3) return !!form.firstName && !!form.lastName && !!form.email;
    return true;
  };

  const handleNext = () => {
    if (step < 4) setStep(s => s + 1);
    else navigate("/checkout", { state: { form } });
  };

  const selectedPatent = PATENT_TYPES.find(p => p.id === form.patentType);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-[72px]">
      {/* Header */}
      <div className="bg-[#0D1E3D] py-10">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-2xl mb-2">
            Start Your Patent Application
          </h1>
          <p className="text-white/50 text-sm">Complete the form below — our team reviews every submission within 24 hours.</p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto px-4 mt-8">
          <div className="flex items-center justify-between relative">
            <div
              className="absolute top-4 left-0 h-0.5 bg-white/10 w-full"
              style={{ zIndex: 0 }}
            />
            <div
              className="absolute top-4 left-0 h-0.5 bg-[#C49A28] transition-all duration-500"
              style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%`, zIndex: 1 }}
            />
            {STEPS.map(s => (
              <div key={s.num} className="flex flex-col items-center gap-1.5 z-10">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${step > s.num
                    ? "bg-[#C49A28] text-white"
                    : step === s.num
                      ? "bg-white text-[#0D1E3D] ring-2 ring-[#C49A28] ring-offset-2 ring-offset-[#0D1E3D]"
                      : "bg-white/15 text-white/50"
                    }`}
                >
                  {step > s.num ? <CheckCircle size={14} /> : s.num}
                </div>
                <span className={`text-xs hidden sm:block ${step === s.num ? "text-[#C49A28] font-medium" : "text-white/40"}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Step 1: Patent Type */}
          {step === 1 && (
            <div className="p-7 sm:p-9">
              <h2 className="text-[#0D1E3D] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem" }}>
                Select Your Patent Type
              </h2>
              <p className="text-gray-500 text-sm mb-7">Choose the type of patent protection that best fits your needs. Not sure? Select Provisional to start.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PATENT_TYPES.map(pt => (
                  <button
                    key={pt.id}
                    onClick={() => set("patentType", pt.id)}
                    className={`relative text-left rounded-xl border-2 p-5 transition-all duration-200 hover:shadow-md ${form.patentType === pt.id
                      ? "border-[#C49A28] bg-[#C49A28]/5 shadow-md"
                      : "border-gray-200 hover:border-[#C49A28]/40"
                      }`}
                  >
                    {pt.popular && (
                      <div className="absolute -top-2.5 left-4 px-2.5 py-0.5 bg-[#C49A28] rounded-full">
                        <span className="text-white text-xs font-semibold">Popular</span>
                      </div>
                    )}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${form.patentType === pt.id ? "bg-[#C49A28] text-white" : "bg-[#0D1E3D]/5 text-[#0D1E3D]"}`}>
                      {pt.icon}
                    </div>
                    <div className="text-sm font-semibold text-[#0D1E3D] mb-0.5">{pt.title}</div>
                    <div className="text-xs text-gray-400 mb-2">{pt.subtitle}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C49A28] text-sm font-semibold">{pt.price}</span>
                      <span className="text-gray-400 text-xs flex items-center gap-1"><Clock size={11} /> {pt.turnaround}</span>
                    </div>
                    {form.patentType === pt.id && (
                      <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#C49A28] flex items-center justify-center">
                        <CheckCircle size={12} className="text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {form.patentType && selectedPatent && (
                <div className="mt-5 p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-700">
                  <strong>{selectedPatent.title}:</strong> {selectedPatent.desc}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Invention Details */}
          {step === 2 && (
            <div className="p-7 sm:p-9">
              <h2 className="text-[#0D1E3D] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem" }}>
                Tell Us About Your Invention
              </h2>
              <p className="text-gray-500 text-sm mb-7">Describe your invention in plain language. Our attorneys will translate it into precise legal claims.</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Invention Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    value={form.inventionName}
                    onChange={e => set("inventionName", e.target.value)}
                    placeholder="e.g., Self-Cleaning Water Bottle with UV Filter"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Describe Your Invention <span className="text-red-400">*</span></label>
                  <textarea
                    value={form.inventionDescription}
                    onChange={e => set("inventionDescription", e.target.value)}
                    rows={5}
                    placeholder="Describe what your invention does, how it works, and what problem it solves. Include any key features or components."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">Minimum 50 characters. Don't worry about legal language.</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry / Field <span className="text-red-400">*</span></label>
                  <select
                    value={form.industry}
                    onChange={e => set("industry", e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                  >
                    <option value="">Select your industry...</option>
                    {INDUSTRIES.map(ind => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Do you have a prototype?</label>
                    <div className="flex gap-3">
                      {["Yes", "No", "In progress"].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => set("hasPrototype", opt)}
                          className={`flex-1 py-2 rounded-lg text-sm border transition-all ${form.hasPrototype === opt
                            ? "bg-[#0D1E3D] text-white border-[#0D1E3D]"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:border-[#0D1E3D]/30"
                            }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Previously disclosed publicly?</label>
                    <div className="flex gap-3">
                      {["Yes", "No"].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => set("isPreviouslyDisclosed", opt)}
                          className={`flex-1 py-2 rounded-lg text-sm border transition-all ${form.isPreviouslyDisclosed === opt
                            ? "bg-[#0D1E3D] text-white border-[#0D1E3D]"
                            : "bg-gray-50 text-gray-600 border-gray-200 hover:border-[#0D1E3D]/30"
                            }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Personal Info */}
          {step === 3 && (
            <div className="p-7 sm:p-9">
              <h2 className="text-[#0D1E3D] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem" }}>
                Your Contact Information
              </h2>
              <p className="text-gray-500 text-sm mb-7">We'll use this to send you your consultation details and keep you updated on your application.</p>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name <span className="text-red-400">*</span></label>
                    <div className="relative">
                      <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={form.firstName}
                        onChange={e => set("firstName", e.target.value)}
                        placeholder="Jane"
                        className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name <span className="text-red-400">*</span></label>
                    <div className="relative">
                      <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={form.lastName}
                        onChange={e => set("lastName", e.target.value)}
                        placeholder="Smith"
                        className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address <span className="text-red-400">*</span></label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => set("email", e.target.value)}
                      placeholder="jane@company.com"
                      className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={e => set("phone", e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Company / Organization (optional)</label>
                  <div className="relative">
                    <Building size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => set("company", e.target.value)}
                      placeholder="Your company name"
                      className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Timeline</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["ASAP", "1–2 months", "Flexible"].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => set("timeline", t)}
                        className={`py-2.5 rounded-lg text-sm border transition-all ${form.timeline === t
                          ? "bg-[#0D1E3D] text-white border-[#0D1E3D]"
                          : "bg-gray-50 text-gray-600 border-gray-200 hover:border-[#0D1E3D]/30"
                          }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes (optional)</label>
                  <textarea
                    value={form.additionalNotes}
                    onChange={e => set("additionalNotes", e.target.value)}
                    rows={3}
                    placeholder="Any specific concerns, questions, or details you'd like us to know..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="p-7 sm:p-9">
              <h2 className="text-[#0D1E3D] mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem" }}>
                Review Your Application
              </h2>
              <p className="text-gray-500 text-sm mb-7">Please confirm all details are correct before proceeding to checkout.</p>

              <div className="space-y-5">
                {/* Patent type */}
                <div className="bg-[#0D1E3D] rounded-xl p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-white/50 text-xs uppercase tracking-wider mb-1">Selected Service</div>
                      <div className="text-white font-semibold">{selectedPatent?.title}</div>
                      <div className="text-white/50 text-sm mt-0.5">{selectedPatent?.desc}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[#C49A28] font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>{selectedPatent?.price}</div>
                      <div className="text-white/40 text-xs">{selectedPatent?.turnaround}</div>
                    </div>
                  </div>
                </div>

                {/* Invention */}
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Invention Details</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-gray-400">Invention Name</div>
                      <div className="text-sm text-[#0D1E3D] font-medium">{form.inventionName || "—"}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Industry</div>
                      <div className="text-sm text-[#0D1E3D] font-medium">{form.industry || "—"}</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-xs text-gray-400">Description</div>
                      <div className="text-sm text-[#0D1E3D]">{form.inventionDescription?.slice(0, 150)}{form.inventionDescription?.length > 150 ? "..." : ""}</div>
                    </div>
                    {form.hasPrototype && (
                      <div>
                        <div className="text-xs text-gray-400">Prototype</div>
                        <div className="text-sm text-[#0D1E3D] font-medium">{form.hasPrototype}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact */}
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Contact Information</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-xs text-gray-400">Name</div>
                      <div className="text-sm text-[#0D1E3D] font-medium">{form.firstName} {form.lastName}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Email</div>
                      <div className="text-sm text-[#0D1E3D] font-medium">{form.email}</div>
                    </div>
                    {form.phone && (
                      <div>
                        <div className="text-xs text-gray-400">Phone</div>
                        <div className="text-sm text-[#0D1E3D] font-medium">{form.phone}</div>
                      </div>
                    )}
                    {form.company && (
                      <div>
                        <div className="text-xs text-gray-400">Company</div>
                        <div className="text-sm text-[#0D1E3D] font-medium">{form.company}</div>
                      </div>
                    )}
                    {form.timeline && (
                      <div>
                        <div className="text-xs text-gray-400">Timeline</div>
                        <div className="text-sm text-[#0D1E3D] font-medium">{form.timeline}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Trust signals */}
                <div className="flex flex-wrap gap-4 pt-2">
                  {[
                    { icon: <Lock size={13} className="text-[#C49A28]" />, text: "Secure & Confidential" },
                    { icon: <Shield size={13} className="text-[#C49A28]" />, text: "Attorney-Client Privilege" },
                    { icon: <Star size={13} className="text-[#C49A28]" />, text: "24hr Response Guarantee" },
                  ].map(t => (
                    <div key={t.text} className="flex items-center gap-1.5">
                      {t.icon}
                      <span className="text-xs text-gray-500">{t.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="px-7 sm:px-9 py-5 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-gray-600 border border-gray-200 hover:bg-white text-sm font-medium transition-all"
              >
                <ArrowLeft size={15} /> Back
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={handleNext}
              disabled={!canNext()}
              className={`flex items-center gap-2 px-7 py-3 rounded-xl text-white text-sm font-semibold transition-all duration-200 ${canNext()
                ? "shadow-md hover:shadow-lg hover:scale-[1.02]"
                : "opacity-40 cursor-not-allowed"
                }`}
              style={{ background: canNext() ? "linear-gradient(135deg, #C49A28 0%, #E8C547 100%)" : "#9CA3AF" }}
            >
              {step === 4 ? (
                <>Proceed to Checkout <ChevronRight size={16} /></>
              ) : (
                <>Continue <ArrowRight size={16} /></>
              )}
            </button>
          </div>
        </div>

        {/* Trust bar below */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-6">
          {["USPTO Registered Attorneys", "No Hidden Fees", "100% Secure", "Money-Back Guarantee"].map(item => (
            <div key={item} className="flex items-center gap-1.5">
              <CheckCircle size={13} className="text-[#C49A28]" />
              <span className="text-gray-500 text-xs">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
