import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router";
import {
  CheckCircle, Lock, Shield, CreditCard, FileText,
  Clock, ArrowLeft, Star, ChevronDown, ChevronUp, BadgeCheck
} from "lucide-react";

const PATENT_PRICES: Record<string, { label: string; base: number; gov: number; turnaround: string }> = {
  provisional: { label: "Provisional Patent Application", base: 549, gov: 250, turnaround: "7 business days" },
  utility: { label: "Utility Patent Application", base: 1899, gov: 600, turnaround: "3–4 weeks" },
  design: { label: "Design Patent Application", base: 1099, gov: 400, turnaround: "2–3 weeks" },
  pct: { label: "PCT International Application", base: 2999, gov: 1000, turnaround: "4–6 weeks" },
};

const ADD_ONS = [
  { id: "expedited", label: "Expedited Review", desc: "Priority handling — shorten turnaround by 50%", price: 299 },
  { id: "search", label: "Prior Art Search Report", desc: "Detailed patentability analysis before filing", price: 399 },
  { id: "response", label: "Office Action Response", desc: "Professional response to USPTO examiner rejections", price: 599 },
];

export function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const form = (location.state as any)?.form || {};

  const patentType = form.patentType || "provisional";
  const pricing = PATENT_PRICES[patentType] || PATENT_PRICES.provisional;

  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [showSummary, setShowSummary] = useState(true);
  const [payment, setPayment] = useState({
    cardName: form.firstName ? `${form.firstName} ${form.lastName}` : "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [processing, setProcessing] = useState(false);

  const toggleAddOn = (id: string) =>
    setSelectedAddOns(p => p.includes(id) ? p.filter(a => a !== id) : [...p, id]);

  const addOnTotal = selectedAddOns.reduce((acc, id) => {
    const addon = ADD_ONS.find(a => a.id === id);
    return acc + (addon?.price || 0);
  }, 0);

  const subtotal = pricing.base + addOnTotal;
  const govFee = pricing.gov;
  const total = subtotal + govFee;

  const setP = (f: string, v: string) => setPayment(p => ({ ...p, [f]: v }));

  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length > 2) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits;
  };

  const canSubmit = payment.cardName && payment.cardNumber.replace(/\s/g, "").length === 16
    && payment.expiry.length === 5 && payment.cvv.length >= 3 && agree;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] pt-[72px] flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center bg-white rounded-2xl shadow-xl border border-gray-100 p-10">
          <div className="w-20 h-20 rounded-full bg-green-50 border-4 border-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#0D1E3D] text-2xl mb-3">
            Application Submitted!
          </h1>
          <p className="text-gray-500 mb-6">
            Thank you, {form.firstName || "there"}! Your {pricing.label} has been received. A USPTO-registered attorney will review your submission and reach out within <strong>24 hours</strong>.
          </p>
          <div className="bg-[#0D1E3D] rounded-xl p-5 text-left mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white/50 text-xs uppercase tracking-wider">Order Confirmation</span>
              <span className="text-[#C49A28] text-xs font-semibold">#PE-{Math.floor(100000 + Math.random() * 900000)}</span>
            </div>
            <div className="text-white font-medium text-sm">{pricing.label}</div>
            <div className="text-white/50 text-sm mt-1">Confirmation sent to: {form.email || "your email"}</div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-500 justify-center">
              <Clock size={14} className="text-[#C49A28]" />
              Expected turnaround: {pricing.turnaround}
            </div>
          </div>
          <Link
            to="/"
            className="mt-6 inline-block px-7 py-3 rounded-xl text-white font-semibold text-sm"
            style={{ background: "linear-gradient(135deg, #0D1E3D 0%, #1A3264 100%)" }}
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-[72px]">
      {/* Header */}
      <div className="bg-[#0D1E3D] py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="text-white/50 hover:text-white flex items-center gap-1.5 text-sm transition-colors"
            >
              <ArrowLeft size={15} /> Back
            </button>
            <span className="text-white/20">/</span>
            <span className="text-white text-sm font-medium">Checkout</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-2xl mt-3">
            Complete Your Order
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <Lock size={12} className="text-[#C49A28]" />
            <span className="text-white/40 text-xs">Secured by 256-bit SSL encryption</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Left: Payment Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Review */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[#0D1E3D] font-semibold">Applicant Information</h2>
                  <Link to="/start" className="text-[#C49A28] text-xs hover:underline">Edit</Link>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-0.5">Name</div>
                    <div className="text-[#0D1E3D] font-medium">{form.firstName} {form.lastName}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="text-xs text-gray-400 mb-0.5">Email</div>
                    <div className="text-[#0D1E3D] font-medium truncate">{form.email || "—"}</div>
                  </div>
                  {form.company && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-400 mb-0.5">Company</div>
                      <div className="text-[#0D1E3D] font-medium">{form.company}</div>
                    </div>
                  )}
                  {form.inventionName && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <div className="text-xs text-gray-400 mb-0.5">Invention</div>
                      <div className="text-[#0D1E3D] font-medium truncate">{form.inventionName}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Add-ons */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <h2 className="text-[#0D1E3D] font-semibold mb-1">Enhance Your Service</h2>
                <p className="text-gray-400 text-sm mb-4">Optional add-ons to strengthen your patent protection.</p>
                <div className="space-y-3">
                  {ADD_ONS.map(ao => (
                    <label
                      key={ao.id}
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedAddOns.includes(ao.id)
                        ? "border-[#C49A28] bg-[#C49A28]/5"
                        : "border-gray-200 hover:border-[#C49A28]/30"
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedAddOns.includes(ao.id)}
                        onChange={() => toggleAddOn(ao.id)}
                        className="mt-1 accent-[#C49A28]"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-[#0D1E3D]">{ao.label}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{ao.desc}</div>
                      </div>
                      <div className="text-[#C49A28] font-semibold text-sm shrink-0">+${ao.price}</div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <h2 className="text-[#0D1E3D] font-semibold mb-4">Payment Details</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Name on Card</label>
                    <input
                      type="text"
                      required
                      value={payment.cardName}
                      onChange={e => setP("cardName", e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                    <div className="relative">
                      <CreditCard size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        required
                        value={payment.cardNumber}
                        onChange={e => setP("cardNumber", formatCard(e.target.value))}
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                        className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all font-mono tracking-widest"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                      <input
                        type="text"
                        required
                        value={payment.expiry}
                        onChange={e => setP("expiry", formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                      <div className="relative">
                        <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          required
                          value={payment.cvv}
                          onChange={e => setP("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                          placeholder="•••"
                          maxLength={4}
                          className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#C49A28]/40 focus:border-[#C49A28] bg-gray-50 transition-all font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Accepted cards */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-gray-400">We accept:</span>
                    {["Visa", "MC", "Amex", "Discover"].map(card => (
                      <span key={card} className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-500 font-medium">{card}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Agreement */}
              <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={e => setAgree(e.target.checked)}
                    className="mt-1 accent-[#C49A28]"
                  />
                  <span className="text-sm text-gray-600 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-[#C49A28] underline">Terms of Service</a> and{" "}
                    <a href="#" className="text-[#C49A28] underline">Privacy Policy</a>.
                    I understand that Patent Express will connect me with a USPTO-registered attorney who will review and file my application. Payment is charged upon submission.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={!canSubmit || processing}
                className={`w-full py-4 rounded-xl text-white font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 ${canSubmit && !processing
                  ? "shadow-lg hover:shadow-xl hover:scale-[1.01]"
                  : "opacity-50 cursor-not-allowed"
                  }`}
                style={{ background: canSubmit ? "linear-gradient(135deg, #C49A28 0%, #E8C547 100%)" : "#9CA3AF" }}
              >
                {processing ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                    </svg>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <Lock size={16} />
                    Pay ${total.toLocaleString()} & Submit Application
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs">
                <Shield size={12} className="text-[#C49A28]" />
                <span>256-bit SSL encryption · PCI DSS compliant · Your data is never stored</span>
              </div>
            </form>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden sticky top-24">
              <div
                className="px-6 py-4 cursor-pointer flex items-center justify-between"
                style={{ background: "linear-gradient(135deg, #0D1E3D 0%, #1A3264 100%)" }}
                onClick={() => setShowSummary(!showSummary)}
              >
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-[#C49A28]" />
                  <span className="text-white font-semibold text-sm">Order Summary</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#C49A28] font-bold">${total.toLocaleString()}</span>
                  {showSummary ? <ChevronUp size={15} className="text-white/50" /> : <ChevronDown size={15} className="text-white/50" />}
                </div>
              </div>

              {showSummary && (
                <div className="p-6">
                  {/* Service */}
                  <div className="mb-5">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Service</div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-[#0D1E3D]">{pricing.label}</div>
                        <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                          <Clock size={10} /> {pricing.turnaround}
                        </div>
                      </div>
                      <div className="text-sm font-semibold text-[#0D1E3D] shrink-0">${pricing.base.toLocaleString()}</div>
                    </div>
                  </div>

                  {/* Add-ons summary */}
                  {selectedAddOns.length > 0 && (
                    <div className="mb-5">
                      <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Add-ons</div>
                      {selectedAddOns.map(id => {
                        const ao = ADD_ONS.find(a => a.id === id);
                        if (!ao) return null;
                        return (
                          <div key={id} className="flex justify-between text-sm mb-1.5">
                            <span className="text-gray-600">{ao.label}</span>
                            <span className="text-[#0D1E3D] font-medium">${ao.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Breakdown */}
                  <div className="border-t border-gray-100 pt-4 space-y-2.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Attorney Fees</span>
                      <span className="text-[#0D1E3D]">${(subtotal - addOnTotal).toLocaleString()}</span>
                    </div>
                    {addOnTotal > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Add-ons</span>
                        <span className="text-[#0D1E3D]">${addOnTotal.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">USPTO Government Fees</span>
                      <span className="text-[#0D1E3D]">${govFee.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between">
                      <span className="font-semibold text-[#0D1E3D]">Total Due Today</span>
                      <span className="font-bold text-[#0D1E3D] text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>${total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* What's included */}
                  <div className="mt-5 pt-5 border-t border-gray-100">
                    <div className="text-xs text-gray-400 uppercase tracking-wider mb-3">What's Included</div>
                    <ul className="space-y-2">
                      {[
                        "USPTO-registered attorney review",
                        "Prior art patentability search",
                        "Application drafting & claim writing",
                        "USPTO filing fees included",
                        "Application status tracking",
                        "Dedicated case manager",
                      ].map(item => (
                        <li key={item} className="flex items-center gap-2">
                          <BadgeCheck size={13} className="text-[#C49A28] shrink-0" />
                          <span className="text-xs text-gray-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Trust */}
                  <div className="mt-5 pt-5 border-t border-gray-100">
                    <div className="flex items-center gap-2 mb-3">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} size={13} className="fill-[#C49A28] text-[#C49A28]" />
                      ))}
                      <span className="text-xs text-gray-400">4.9/5 from 3,200+ clients</span>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-100">
                      <Shield size={14} className="text-green-500 mt-0.5 shrink-0" />
                      <span className="text-xs text-green-700">
                        <strong>30-Day Money-Back Guarantee.</strong> If we can't file your application for any reason, we'll refund 100% of attorney fees.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
