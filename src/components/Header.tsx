import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderProps {
  totalAmount: number;
  totalItems: number;
}

const Header = ({ totalAmount, totalItems }: HeaderProps) => {
  return (
    <>
      {/* Top contact bar */}
      <div className="bg-header-bg text-header-foreground text-xs py-1.5 px-3 flex flex-wrap items-center justify-between gap-1">
        <a href="mailto:suriyadinesh9342688671@gmail.com" className="flex items-center gap-1 hover:text-festive-gold transition-colors">
          <Mail className="w-3 h-3" />
          <span className="hidden sm:inline">suriyadinesh9342688671@gmail.com</span>
          <span className="sm:hidden">Email</span>
        </a>
        <div className="flex items-center gap-3">
          <a href="tel:+919342688671" className="flex items-center gap-1 hover:text-festive-gold transition-colors">
            <Phone className="w-3 h-3" />
            +91 9342688671
          </a>
          <a href="https://wa.me/919342688671" target="_blank" rel="noopener noreferrer" className="bg-festive-green text-primary-foreground px-2 py-0.5 rounded text-[10px] font-semibold">
            WhatsApp
          </a>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-header-bg text-header-foreground py-4 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              🎆 Abi <span className="text-festive-gold">Crackers</span>
            </h1>
            <p className="text-xs text-festive-gold mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Direct from Sivakasi
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-primary text-primary-foreground px-3 py-1.5 rounded-lg text-center">
              <div className="text-[10px] uppercase tracking-wide font-medium opacity-80">
                {totalItems} items
              </div>
              <div className="text-lg font-bold tabular-nums">
                ₹{totalAmount.toLocaleString("en-IN")}
              </div>
            </div>
            <Link
              to="/admin"
              className="inline-flex rounded-md border border-festive-gold/60 px-3 py-2 text-xs font-semibold text-festive-gold hover:bg-festive-gold/10 transition-colors whitespace-nowrap"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-primary via-festive-gold to-primary text-primary-foreground py-3 px-4 text-center">
        <p className="text-sm font-bold tracking-wide">
          🎇 DIWALI MEGA SALE — Flat <span className="text-2xl">90%</span> OFF on ALL Crackers! 🎇
        </p>
        <p className="text-xs mt-0.5 opacity-90">100% Quality • Factory Direct Pricing • Safe & Certified</p>
      </div>
    </>
  );
};

export default Header;
