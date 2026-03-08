import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4 pt-[72px]">
      <div className="text-center">
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "6rem", fontWeight: 700, color: "#0D1E3D", opacity: 0.1, lineHeight: 1 }}>404</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-[#0D1E3D] text-3xl mt-2 mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-7">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #0D1E3D 0%, #1A3264 100%)" }}
        >
          <ArrowLeft size={15} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
