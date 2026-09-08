"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Menu,
  X,
  PhoneCall,
  ArrowRight,
  Users,
  Flame,
  Compass,
  Calendar,
  ShieldCheck,
  SlidersHorizontal,
  Info,
  User,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Group Trips", href: "#journeys", icon: Users },
  { label: "Deals", href: "#journeys", icon: Flame, badge: "HOT" },
  { label: "Travel Styles", href: "#travel-styles", icon: Compass },
  { label: "Upcoming Group Trips", href: "#journeys", icon: Calendar },
  { label: "Middle Age Trips", href: "#travel-styles", icon: ShieldCheck },
  { label: "Customised Trips", href: "#planning", icon: SlidersHorizontal },
  { label: "More About Us", href: "#manifesto", icon: Info },
];


export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        isScrolled ? "shadow-md" : "border-b border-[#E2ECEF]"
      }`}
    >
      {/* Top Main Row */}
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Moving Mania Brand & Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86]"
          aria-label="Moving Mania Home"
        >
          {/* Brand Mountain + Sun Icon */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 sm:h-9 sm:w-9 transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="32" cy="11" r="5" fill="#FF6B00" />
            <path d="M6 31L16 13L24 25L21 31H6Z" fill="#0A7C86" />
            <path d="M16 13L19 21L16 25L13 31H6L16 13Z" fill="#014D5B" />
            <path d="M16 13L18 17L16 19L14 17L16 13Z" fill="#FFFFFF" />
            <path d="M18 31L26 9L36 31H18Z" fill="#0A7C86" />
            <path d="M18 31L26 9L28 19L24 31H18Z" fill="#014D5B" />
            <path d="M26 9L28 14L26 16L24 14L26 9Z" fill="#FFFFFF" />
          </svg>

          <div className="flex flex-col">
            <div className="flex items-center text-xl sm:text-2xl font-bold tracking-tight leading-none">
              <span className="text-[#014D5B]">MOVING</span>
              <span className="text-[#FF6B00] ml-1">MANIA</span>
            </div>
            <span className="hidden sm:block text-[9px] tracking-wider uppercase font-medium text-[#0A7C86] mt-0.5">
              More Than Travel · It&apos;s a Feeling
            </span>
          </div>
        </Link>

        {/* Center: Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-lg mx-6 lg:mx-12">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86]" />
            <input
              type="text"
              placeholder="Search destinations, trips & experiences"
              className="w-full h-11 pl-11 pr-24 rounded-full bg-[#F4F9FA] border border-[#D7EDF4] text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/70 focus:outline-none focus:border-[#0A7C86] focus:bg-white focus:ring-2 focus:ring-[#0A7C86]/20 transition-all shadow-xs"
            />
            <button
              type="button"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#014D5B] hover:bg-[#FF6B00] text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors shadow-xs cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>


        {/* Right: Contact & Action CTA */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Helpline */}
          <a
            href="tel:+919876543210"
            className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-full hover:bg-[#F0F9FA] transition-colors"
            title="Call Our Travel Experts"
          >
            <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
              <PhoneCall className="size-4" />
            </div>
            <div className="text-left">
              <span className="text-[10px] uppercase font-semibold tracking-wider text-[#4B6368] block leading-tight">
                Talk to Expert
              </span>
              <span className="text-xs font-bold text-[#014D5B] tracking-tight">
                +91 98765 43210
              </span>
            </div>
          </a>

          {/* Login / Account */}
          <Link
            href="#manifesto"
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#014D5B] hover:bg-[#F0F9FA] hover:text-[#FF6B00] transition-colors"
          >
            <User className="size-4 text-[#0A7C86]" />
            <span>Login</span>
          </Link>

          {/* Primary CTA */}
          <Link
            href="#journeys"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F7931E] hover:bg-[#FF6B00] text-white px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Explore Trips</span>
            <ArrowRight className="size-3.5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex size-9 items-center justify-center rounded-full border border-[#D7EDF4] text-[#014D5B] transition-colors hover:bg-[#F0F9FA] md:hidden"
          >
            {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Row 2: Navigation Categories Row (Desktop) */}
      <div className="hidden md:block border-t border-[#EAF2F4] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Trip Categories"
            className="flex items-center justify-between gap-1 py-2 overflow-x-auto scrollbar-none"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium text-[#333333] hover:text-[#014D5B] hover:bg-[#F0F9FA] transition-all whitespace-nowrap"
              >
                <item.icon className="size-3.5 text-[#0A7C86] group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF6B00] text-white leading-none">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E2ECEF] bg-white px-5 py-5 md:hidden shadow-xl">
          {/* Mobile Search */}
          <div className="relative mb-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86]" />
            <input
              type="text"
              placeholder="Search destinations, trips..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F4F9FA] border border-[#D7EDF4] text-xs text-[#333333] placeholder:text-[#4B6368]/70 focus:outline-none focus:border-[#0A7C86]"
            />
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B6368] mb-1">
              Explore Journeys
            </span>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium text-[#333333] hover:bg-[#F0F9FA] hover:text-[#014D5B] transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className="size-4 text-[#0A7C86]" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF6B00] text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Contact & CTAs */}
          <div className="mt-5 pt-4 border-t border-[#E2ECEF] flex flex-col gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2.5 text-xs text-[#014D5B] font-semibold p-2.5 rounded-lg bg-[#F0F9FA]"
            >
              <PhoneCall className="size-4 text-[#0A7C86]" />
              <span>Call Expert: +91 98765 43210</span>
            </a>

            <Link
              href="#planning"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center rounded-full bg-[#014D5B] text-white py-2.5 text-xs font-semibold hover:bg-[#0A7C86] transition-colors"
            >
              Plan Custom Trip
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

