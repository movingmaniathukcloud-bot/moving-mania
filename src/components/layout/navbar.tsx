"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  PhoneCall,
  ArrowRight,
  Flame,
  Compass,
  Calendar,
  SlidersHorizontal,
  Info,
  ShoppingBag,
} from "lucide-react";
import { TOURS } from "@/lib/tours-data";
import { MERCHANDISE_PRODUCTS } from "@/lib/merchandise-data";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  isExternal?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Upcoming Group Trips", href: "/#journeys", icon: Calendar },
  { label: "Deals", href: "/#journeys", icon: Flame, badge: "HOT" },
  { label: "Travel Styles", href: "/#travel-styles", icon: Compass },
  {
    label: "Customised Trips",
    href: "/custom-trip",
    icon: SlidersHorizontal,
  },
  { label: "More About Us", href: "/#manifesto", icon: Info },
  { label: "Merchandise", href: "/merchandise", icon: ShoppingBag },
];

interface SearchResult {
  title: string;
  subtitle: string;
  href: string;
  type: "Tour" | "Merch" | "Planner";
}

function getSearchResults(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const plannerMatches: SearchResult[] =
    "custom trip planner dream trip customise customize".includes(q) ||
    q.includes("custom") ||
    q.includes("plan")
      ? [
          {
            title: "Custom Trip Planner",
            subtitle: "Plan your personalized dream journey",
            href: "/custom-trip",
            type: "Planner",
          },
        ]
      : [];

  const tourMatches: SearchResult[] = TOURS.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.destination.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q)
  )
    .slice(0, 5)
    .map((t) => ({
      title: t.name,
      subtitle: `${t.durationBadge} · ${t.startingPrice} + 5% GST`,
      href: `/tours/${t.slug}`,
      type: "Tour",
    }));

  const merchMatches: SearchResult[] = MERCHANDISE_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      (p.category && p.category.toLowerCase().includes(q))
  )
    .slice(0, 3)
    .map((p) => ({
      title: p.name,
      subtitle: `₹${p.price.toLocaleString("en-IN")}`,
      href: "/merchandise",
      type: "Merch",
    }));

  return [...plannerMatches, ...tourMatches, ...merchMatches].slice(0, 6);
}

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const searchResults = getSearchResults(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      router.push(searchResults[0].href);
    } else if (searchQuery.trim()) {
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
      router.push("/#journeys");
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        isScrolled ? "shadow-md" : "border-b border-[#E2ECEF]"
      }`}
    >
      {/* Top Main Row */}
      <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between gap-1.5 sm:gap-3 px-2.5 min-[380px]:px-4 sm:px-6 lg:px-8">
        {/* Left: Moving Mania Brand & Logo */}
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="group flex items-center gap-1.5 sm:gap-2.5 rounded-lg shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86]"
          aria-label="Moving Mania Home"
        >
          {/* Brand Mountain + Sun Icon */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="size-6 min-[380px]:size-8 sm:size-9 shrink-0 transition-transform duration-200 group-hover:scale-105"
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
            <div className="flex items-center text-[15px] min-[380px]:text-xl sm:text-2xl font-bold tracking-tight leading-none">
              <span className="text-[#014D5B]">MOVING</span>
              <span className="text-[#FF6B00] ml-0.5 min-[380px]:ml-1">MANIA</span>
            </div>
            <span className="hidden sm:block text-[9px] tracking-wider uppercase font-medium text-[#0A7C86] mt-0.5">
              More Than Travel · It&apos;s a Feeling
            </span>
          </div>
        </Link>

        {/* Center: Search Bar (Desktop & Tablet) */}
        <div
          ref={searchContainerRef}
          className="hidden md:flex flex-1 max-w-lg mx-2 lg:mx-8 xl:mx-12 relative"
        >
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <Search className="absolute left-3.5 lg:left-4 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              aria-label="Search destinations, trips and merchandise"
              placeholder="Search destinations, trips..."
              className="w-full h-10 lg:h-11 pl-10 lg:pl-11 pr-20 lg:pr-24 rounded-full bg-[#F4F9FA] border border-[#D7EDF4] text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/70 focus:outline-none focus:border-[#0A7C86] focus:bg-white focus:ring-2 focus:ring-[#0A7C86]/20 transition-all shadow-xs"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#014D5B] hover:bg-[#FF6B00] text-white text-xs font-semibold px-3.5 lg:px-4 py-1.5 lg:py-2 rounded-full transition-colors shadow-xs cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Search Results Dropdown */}
          {isSearchOpen && searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white border border-[#E2ECEF] shadow-xl overflow-hidden z-50">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[#F0F6F8]">
                  {searchResults.map((result) => (
                    <li key={`${result.type}-${result.title}`}>
                      <Link
                        href={result.href}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-[#F0F9FA] transition-colors"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-xs font-bold text-[#014D5B] truncate">
                            {result.title}
                          </p>
                          <p className="text-[11px] text-[#4B6368]">
                            {result.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FFF7E6] px-2 py-0.5 text-[10px] font-bold text-[#FF6B00]">
                          {result.type}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 text-xs text-[#4B6368]">
                  No trips or merchandise matching &ldquo;{searchQuery}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Contact & Action CTA */}
        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 shrink-0">
          {/* Helpline */}
          <a
            href="tel:+919876543210"
            className="hidden lg:flex items-center gap-2.5 px-3 py-1.5 rounded-full hover:bg-[#F0F9FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86]"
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

          {/* Primary CTA */}
          <Link
            href="/#journeys"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#F7931E] hover:bg-[#FF6B00] text-white px-2.5 py-1.5 min-[380px]:px-4 min-[380px]:py-2 sm:px-5 sm:py-2.5 text-[10.5px] min-[380px]:text-xs sm:text-sm font-semibold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]"
          >
            <span>Explore Trips</span>
            <ArrowRight className="hidden min-[360px]:inline-block size-3 sm:size-3.5 shrink-0" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex size-8 min-[380px]:size-9 shrink-0 items-center justify-center rounded-full border border-[#D7EDF4] text-[#014D5B] transition-colors hover:bg-[#F0F9FA] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86]"
          >
            {isMobileMenuOpen ? <X className="size-4 min-[380px]:size-5" /> : <Menu className="size-4 min-[380px]:size-5" />}
          </button>
        </div>
      </div>

      {/* Row 2: Navigation Categories Row (Desktop & Tablet) */}
      <div className="hidden md:block border-t border-[#EAF2F4] bg-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Trip Categories"
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-between gap-x-0.5 lg:gap-x-1 gap-y-1 py-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href === "/merchandise" && pathname === "/merchandise") ||
                (item.href === "/custom-trip" && pathname === "/custom-trip");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  className={`group inline-flex items-center gap-1 lg:gap-1.5 px-1.5 lg:px-3 py-1.5 rounded-full text-[11px] lg:text-[13px] font-medium transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86] ${
                    isActive
                      ? "bg-[#F0F9FA] text-[#014D5B] font-semibold"
                      : "text-[#333333] hover:text-[#014D5B] hover:bg-[#F0F9FA]"
                  }`}
                >
                  <item.icon className="size-3.5 text-[#0A7C86] group-hover:scale-110 transition-transform shrink-0" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF6B00] text-white leading-none">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="border-t border-[#E2ECEF] bg-white px-4 py-5 md:hidden shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search destinations, trips and merchandise"
              placeholder="Search destinations, trips..."
              className="w-full h-10 pl-10 pr-20 rounded-full bg-[#F4F9FA] border border-[#D7EDF4] text-xs text-[#333333] placeholder:text-[#4B6368]/70 focus:outline-none focus:border-[#0A7C86]"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#014D5B] text-white text-[11px] font-semibold px-3 py-1.5 rounded-full cursor-pointer"
            >
              Go
            </button>
          </form>

          {/* Mobile Search Results */}
          {searchQuery.trim().length > 0 && (
            <div className="mb-4 rounded-xl border border-[#E2ECEF] bg-[#F4F9FA]/50 overflow-hidden">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[#E2ECEF]">
                  {searchResults.map((result) => (
                    <li key={`mob-${result.type}-${result.title}`}>
                      <Link
                        href={result.href}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between px-3 py-2 text-xs hover:bg-[#F0F9FA]"
                      >
                        <div className="min-w-0 pr-2">
                          <span className="font-bold text-[#014D5B] block truncate">
                            {result.title}
                          </span>
                          <span className="text-[10px] text-[#4B6368]">
                            {result.subtitle}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#FFF7E6] px-2 py-0.5 text-[10px] font-bold text-[#FF6B00]">
                          {result.type}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-2 text-xs text-[#4B6368]">
                  No results for &ldquo;{searchQuery}&rdquo;
                </p>
              )}
            </div>
          )}

          {/* Navigation Links */}
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B6368] mb-1">
              Explore Journeys
            </span>
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.href === "/merchandise" && pathname === "/merchandise") ||
                (item.href === "/custom-trip" && pathname === "/custom-trip");
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#F0F9FA] text-[#014D5B] font-semibold"
                      : "text-[#333333] hover:bg-[#F0F9FA] hover:text-[#014D5B]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className="size-4 text-[#0A7C86] shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#FF6B00] text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Contact & CTAs */}
          <div className="mt-5 pt-4 border-t border-[#E2ECEF] flex flex-col gap-3">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2.5 text-xs text-[#014D5B] font-semibold p-2.5 rounded-lg bg-[#F0F9FA]"
            >
              <PhoneCall className="size-4 text-[#0A7C86] shrink-0" />
              <span>Call Expert: +91 98765 43210</span>
            </a>

            <Link
              href="/custom-trip"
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
