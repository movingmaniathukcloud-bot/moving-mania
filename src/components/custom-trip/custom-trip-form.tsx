"use client";

import { useState } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Wallet,
  Building2,
  Home,
  Palmtree,
  Tent,
  Bed,
  Sparkles,
  Compass,
  Coffee,
  Trees,
  Eye,
  Mountain,
  Waves,
  Utensils,
  Music,
  Camera,
  Heart,
  Landmark,
  ShoppingBag,
  Car,
  Plus,
  Minus,
  Check,
  AlertCircle,
  MessageCircle,
  ArrowRight,
  User,
  Phone,
  FileText,
} from "lucide-react";
import { WHATSAPP_PHONE_NUMBER } from "@/lib/merchandise-data";

const STAY_OPTIONS = [
  { id: "Hotel", label: "Hotel", icon: Building2, desc: "Hotels & verified stays" },
  { id: "Homestay", label: "Homestay", icon: Home, desc: "Authentic local host stays" },
  { id: "Resort", label: "Resort", icon: Palmtree, desc: "Scenic retreats & luxury" },
  { id: "Camping / Camp", label: "Camping / Camp", icon: Tent, desc: "Under the stars & tents" },
  { id: "Hostel", label: "Hostel", icon: Bed, desc: "Backpacker friendly" },
  { id: "No Preference", label: "No Preference", icon: Sparkles, desc: "Best stay per itinerary" },
] as const;

const EXPERIENCE_OPTIONS = [
  { id: "Adventure", label: "Adventure", icon: Compass },
  { id: "Relaxation", label: "Relaxation", icon: Coffee },
  { id: "Nature & Outdoors", label: "Nature & Outdoors", icon: Trees },
  { id: "Sightseeing", label: "Sightseeing", icon: Eye },
  { id: "Trekking", label: "Trekking", icon: Mountain },
  { id: "Water Activities", label: "Water Activities", icon: Waves },
  { id: "Food Exploration", label: "Food Exploration", icon: Utensils },
  { id: "Nightlife & Parties", label: "Nightlife & Parties", icon: Music },
  { id: "Photography", label: "Photography", icon: Camera },
  { id: "Romantic Getaway", label: "Romantic Getaway", icon: Heart },
  { id: "Cultural Experiences", label: "Cultural Experiences", icon: Landmark },
  { id: "Shopping", label: "Shopping", icon: ShoppingBag },
  { id: "Road Trip", label: "Road Trip", icon: Car },
] as const;

const BUDGET_OPTIONS = [
  { id: "Below ₹5,000", label: "Below ₹5,000", desc: "Budget friendly" },
  { id: "₹5,000–₹10,000", label: "₹5,000–₹10,000", desc: "Pocket saver" },
  { id: "₹10,000–₹15,000", label: "₹10,000–₹15,000", desc: "Most popular" },
  { id: "₹15,000–₹25,000", label: "₹15,000–₹25,000", desc: "Comfortable" },
  { id: "₹25,000–₹40,000", label: "₹25,000–₹40,000", desc: "Premium comfort" },
  { id: "₹40,000+", label: "₹40,000+", desc: "Luxury & bespoke" },
  { id: "Custom Budget", label: "Custom Budget", desc: "Specify custom amount" },
] as const;

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function CustomTripForm() {
  // Today's date in YYYY-MM-DD
  const todayStr = new Date().toISOString().split("T")[0];

  // Form State
  const [pickupDate, setPickupDate] = useState("");
  const [dropDate, setDropDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [travellers, setTravellers] = useState(2);
  const [budget, setBudget] = useState<string>("₹10,000–₹15,000");
  const [customBudget, setCustomBudget] = useState("");
  const [stayPreferences, setStayPreferences] = useState<string[]>(["Homestay"]);
  const [experiences, setExperiences] = useState<string[]>([
    "Adventure",
    "Nature & Outdoors",
    "Sightseeing",
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  // Validation State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  // Handle Pickup Date change: adjust dropDate if needed
  const handlePickupDateChange = (val: string) => {
    setPickupDate(val);
    if (errors.pickupDate) {
      setErrors((prev) => ({ ...prev, pickupDate: "" }));
    }
    // If dropDate is set and is earlier than new pickupDate, update dropDate to pickupDate
    if (dropDate && val && dropDate < val) {
      setDropDate(val);
    }
  };

  const handleDropDateChange = (val: string) => {
    setDropDate(val);
    if (errors.dropDate) {
      setErrors((prev) => ({ ...prev, dropDate: "" }));
    }
  };

  // Toggle Stay Preferences
  const toggleStay = (stayId: string) => {
    if (stayId === "No Preference") {
      setStayPreferences(["No Preference"]);
      return;
    }

    setStayPreferences((prev) => {
      const filtered = prev.filter((item) => item !== "No Preference");
      if (filtered.includes(stayId)) {
        const next = filtered.filter((item) => item !== stayId);
        return next.length > 0 ? next : ["No Preference"];
      } else {
        return [...filtered, stayId];
      }
    });
  };

  // Toggle Experiences
  const toggleExperience = (expId: string) => {
    setExperiences((prev) => {
      if (prev.includes(expId)) {
        return prev.filter((item) => item !== expId);
      } else {
        return [...prev, expId];
      }
    });
  };

  // Validation
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!pickupLocation.trim()) {
      newErrors.pickupLocation = "Please enter your pickup location.";
    }
    if (!destination.trim()) {
      newErrors.destination = "Please enter your destination.";
    }
    if (!pickupDate) {
      newErrors.pickupDate = "Please select a pickup / departure date.";
    }
    if (!dropDate) {
      newErrors.dropDate = "Please select a drop / return date.";
    } else if (pickupDate && dropDate < pickupDate) {
      newErrors.dropDate = "Return date cannot be earlier than pickup date.";
    }
    if (!travellers || travellers < 1) {
      newErrors.travellers = "Number of travellers must be at least 1.";
    }
    if (!budget) {
      newErrors.budget = "Please select a budget range.";
    } else if (budget === "Custom Budget" && !customBudget.trim()) {
      newErrors.customBudget = "Please enter your custom budget.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Generate Message & Launch WhatsApp
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (!validateForm()) {
      // Scroll to top of form smoothly to show error
      const firstErrorKey = Object.keys(errors)[0] || "pickupLocation";
      const el = document.getElementById(firstErrorKey);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
      return;
    }

    // Build the dynamic WhatsApp message matching exact rules
    const lines: string[] = [
      "Hello Moving Mania! 👋",
      "",
      "I would like to plan a customised trip. Here are my preferences:",
      "",
    ];

    if (pickupDate) {
      lines.push(`📅 Pickup Date: ${formatReadableDate(pickupDate)}`);
    }
    if (dropDate) {
      lines.push(`📅 Drop Date: ${formatReadableDate(dropDate)}`);
    }
    if (pickupLocation.trim()) {
      lines.push(`📍 Pickup Location: ${pickupLocation.trim()}`);
    }
    if (destination.trim()) {
      lines.push(`🏔️ Destination: ${destination.trim()}`);
    }
    if (travellers && travellers > 0) {
      lines.push(`👥 Travellers: ${travellers}`);
    }

    const budgetDisplay =
      budget === "Custom Budget" && customBudget.trim()
        ? `Custom Budget (${customBudget.trim()})`
        : budget;
    if (budgetDisplay?.trim()) {
      lines.push(`💰 Budget per Person: ${budgetDisplay.trim()}`);
    }

    if (stayPreferences.length > 0) {
      lines.push("");
      lines.push("🏨 Stay Preference:");
      stayPreferences.forEach((stay) => {
        lines.push(`- ${stay}`);
      });
    }

    if (experiences.length > 0) {
      lines.push("");
      lines.push("✨ Trip Interests:");
      experiences.forEach((exp) => {
        lines.push(`- ${exp}`);
      });
    }

    if (name.trim()) {
      lines.push("");
      lines.push(`👤 Name: ${name.trim()}`);
    }
    if (phone.trim()) {
      if (!name.trim()) lines.push("");
      lines.push(`📞 Contact: ${phone.trim()}`);
    }

    if (specialRequests.trim()) {
      lines.push("");
      lines.push("📝 Additional Requests:");
      lines.push(specialRequests.trim());
    }

    lines.push("");
    lines.push(
      "Please help me plan a trip according to these preferences. I would love to discuss the itinerary and available options."
    );
    lines.push("");
    lines.push("Thank you!");

    const finalMessage = lines.join("\n");
    const whatsAppUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
      finalMessage
    )}`;

    // Open WhatsApp in a new tab
    window.open(whatsAppUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8 sm:space-y-10">
      {/* Validation Banner if errors exist */}
      {submitAttempted && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="rounded-2xl bg-[#FFF2E6] border border-[#FF6B00]/40 p-4 sm:p-5 flex items-start gap-3 shadow-xs"
        >
          <AlertCircle className="size-5 text-[#FF6B00] shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-[#014D5B]">
              Please check the highlighted fields below
            </h4>
            <p className="mt-0.5 text-xs text-[#4B6368]">
              Pickup location, destination, valid travel dates, and budget are required to generate your customized trip proposal.
            </p>
          </div>
        </div>
      )}

      {/* SECTION 1: Locations */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
            <MapPin className="size-4 text-[#FF6B00]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
              1. Where Are You Heading?
            </h2>
            <p className="text-xs text-[#4B6368]">
              Enter your starting point and preferred travel destination.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Pickup Location */}
          <div>
            <label
              htmlFor="pickupLocation"
              className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
            >
              Pickup / Starting Location <span className="text-[#FF6B00]">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
              <input
                id="pickupLocation"
                type="text"
                value={pickupLocation}
                onChange={(e) => {
                  setPickupLocation(e.target.value);
                  if (errors.pickupLocation) {
                    setErrors((prev) => ({ ...prev, pickupLocation: "" }));
                  }
                }}
                placeholder="e.g. Kolkata, Delhi, Mumbai, Bengaluru"
                className={`w-full h-11 pl-10 pr-4 rounded-xl bg-[#F4F9FA] border text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/60 focus:bg-white focus:outline-none transition-all ${
                  errors.pickupLocation
                    ? "border-red-500 focus:ring-2 focus:ring-red-400"
                    : "border-[#D7EDF4] focus:border-[#0A7C86] focus:ring-2 focus:ring-[#0A7C86]/20"
                }`}
              />
            </div>
            {errors.pickupLocation && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.pickupLocation}
              </p>
            )}
          </div>

          {/* Destination */}
          <div>
            <label
              htmlFor="destination"
              className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
            >
              Drop Location / Destination <span className="text-[#FF6B00]">*</span>
            </label>
            <div className="relative">
              <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  if (errors.destination) {
                    setErrors((prev) => ({ ...prev, destination: "" }));
                  }
                }}
                placeholder="e.g. Sikkim, Kashmir, Manali, Kerala, Goa"
                className={`w-full h-11 pl-10 pr-4 rounded-xl bg-[#F4F9FA] border text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/60 focus:bg-white focus:outline-none transition-all ${
                  errors.destination
                    ? "border-red-500 focus:ring-2 focus:ring-red-400"
                    : "border-[#D7EDF4] focus:border-[#0A7C86] focus:ring-2 focus:ring-[#0A7C86]/20"
                }`}
              />
            </div>
            {errors.destination && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.destination}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 2: Travel Dates */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
            <Calendar className="size-4 text-[#FF6B00]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
              2. Travel Dates
            </h2>
            <p className="text-xs text-[#4B6368]">
              Select your departure and return dates. Return date cannot be earlier than departure.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Pickup Date */}
          <div>
            <label
              htmlFor="pickupDate"
              className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
            >
              Pickup / Departure Date <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="pickupDate"
              type="date"
              min={todayStr}
              value={pickupDate}
              onChange={(e) => handlePickupDateChange(e.target.value)}
              className={`w-full h-11 px-4 rounded-xl bg-[#F4F9FA] border text-xs sm:text-sm text-[#333333] focus:bg-white focus:outline-none transition-all ${
                errors.pickupDate
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-[#D7EDF4] focus:border-[#0A7C86] focus:ring-2 focus:ring-[#0A7C86]/20"
              }`}
            />
            {pickupDate && (
              <p className="mt-1 text-[11px] font-semibold text-[#0A7C86]">
                Departure: {formatReadableDate(pickupDate)}
              </p>
            )}
            {errors.pickupDate && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.pickupDate}
              </p>
            )}
          </div>

          {/* Drop Date */}
          <div>
            <label
              htmlFor="dropDate"
              className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
            >
              Drop / Return Date <span className="text-[#FF6B00]">*</span>
            </label>
            <input
              id="dropDate"
              type="date"
              min={pickupDate || todayStr}
              value={dropDate}
              onChange={(e) => handleDropDateChange(e.target.value)}
              className={`w-full h-11 px-4 rounded-xl bg-[#F4F9FA] border text-xs sm:text-sm text-[#333333] focus:bg-white focus:outline-none transition-all ${
                errors.dropDate
                  ? "border-red-500 focus:ring-2 focus:ring-red-400"
                  : "border-[#D7EDF4] focus:border-[#0A7C86] focus:ring-2 focus:ring-[#0A7C86]/20"
              }`}
            />
            {dropDate && (
              <p className="mt-1 text-[11px] font-semibold text-[#0A7C86]">
                Return: {formatReadableDate(dropDate)}
              </p>
            )}
            {errors.dropDate && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.dropDate}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: Travellers & Budget */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
            <Users className="size-4 text-[#FF6B00]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
              3. Travellers &amp; Budget
            </h2>
            <p className="text-xs text-[#4B6368]">
              Tell us how many people are travelling and your budget per person.
            </p>
          </div>
        </div>

        {/* Travellers Counter */}
        <div className="mb-6 pb-6 border-b border-[#F0F6F8]">
          <label className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-2">
            Number of Travellers <span className="text-[#FF6B00]">*</span>
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-2xl bg-[#F4F9FA] border-2 border-[#D7EDF4] p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setTravellers((prev) => Math.max(1, prev - 1))}
                disabled={travellers <= 1}
                className="size-10 rounded-xl bg-white border border-[#D7EDF4] flex items-center justify-center text-[#014D5B] hover:bg-[#D7EDF4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Decrease travellers count"
              >
                <Minus className="size-4" />
              </button>

              <span className="w-16 text-center text-lg sm:text-xl font-black text-[#014D5B]">
                {travellers}
              </span>

              <button
                type="button"
                onClick={() => setTravellers((prev) => prev + 1)}
                className="size-10 rounded-xl bg-white border border-[#D7EDF4] flex items-center justify-center text-[#014D5B] hover:bg-[#D7EDF4] transition-colors"
                aria-label="Increase travellers count"
              >
                <Plus className="size-4" />
              </button>
            </div>

            {/* Quick Pick buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {[1, 2, 4, 6, 10, 15].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTravellers(num)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    travellers === num
                      ? "bg-[#014D5B] text-white shadow-xs"
                      : "bg-[#F4F9FA] text-[#4B6368] hover:bg-[#D7EDF4] hover:text-[#014D5B] border border-[#D7EDF4]"
                  }`}
                >
                  {num} {num === 1 ? "person" : "pax"}
                </button>
              ))}
            </div>
          </div>
          {errors.travellers && (
            <p className="mt-1 text-xs text-red-600 font-medium">
              {errors.travellers}
            </p>
          )}
        </div>

        {/* Budget per person */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider">
              Budget per person <span className="text-[#FF6B00]">*</span>
            </label>
            <span className="text-[11px] font-semibold text-[#0A7C86]">
              Per person basis
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {BUDGET_OPTIONS.map((opt) => {
              const isSelected = budget === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setBudget(opt.id);
                    if (errors.budget) {
                      setErrors((prev) => ({ ...prev, budget: "" }));
                    }
                  }}
                  className={`p-3 rounded-xl text-left border-2 transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? "border-[#014D5B] bg-[#F0F9FA] shadow-xs"
                      : "border-[#E2ECEF] bg-white hover:border-[#0A7C86]/50 hover:bg-[#F4F9FA]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="text-xs sm:text-sm font-extrabold text-[#014D5B]">
                      {opt.label}
                    </span>
                    <span
                      className={`size-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "border-[#014D5B] bg-[#014D5B] text-white"
                          : "border-[#D7EDF4]"
                      }`}
                    >
                      {isSelected && <Check className="size-2.5 stroke-[3]" />}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#4B6368]">
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Custom Budget text input if selected */}
          {budget === "Custom Budget" && (
            <div className="mt-3 p-3.5 rounded-xl bg-[#FFF7E6] border border-[#FFC247]/50">
              <label
                htmlFor="customBudget"
                className="block text-xs font-bold text-[#014D5B] mb-1"
              >
                Enter your custom budget per person: <span className="text-[#FF6B00]">*</span>
              </label>
              <div className="relative max-w-md">
                <Wallet className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#FF6B00] pointer-events-none" />
                <input
                  id="customBudget"
                  type="text"
                  value={customBudget}
                  onChange={(e) => {
                    setCustomBudget(e.target.value);
                    if (errors.customBudget) {
                      setErrors((prev) => ({ ...prev, customBudget: "" }));
                    }
                  }}
                  placeholder="e.g. ₹50,000 per person or ₹30,000–₹35,000"
                  className={`w-full h-10 pl-10 pr-4 rounded-xl bg-white border text-xs sm:text-sm text-[#333333] focus:outline-none ${
                    errors.customBudget
                      ? "border-red-500 focus:ring-2 focus:ring-red-400"
                      : "border-[#D7EDF4] focus:border-[#0A7C86]"
                  }`}
                />
              </div>
              {errors.customBudget && (
                <p className="mt-1 text-xs text-red-600 font-medium">
                  {errors.customBudget}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: Stay Preferences */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
              <Building2 className="size-4 text-[#FF6B00]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
                4. Stay Preference
              </h2>
              <p className="text-xs text-[#4B6368]">
                Select one or more accommodation types you enjoy.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-bold text-[#0A7C86] bg-[#F0F9FA] px-2.5 py-1 rounded-full border border-[#D7EDF4]">
            Multi-select
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {STAY_OPTIONS.map((stay) => {
            const isSelected = stayPreferences.includes(stay.id);
            const Icon = stay.icon;
            return (
              <button
                key={stay.id}
                type="button"
                onClick={() => toggleStay(stay.id)}
                className={`p-3 sm:p-4 rounded-2xl text-left border-2 transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-[#014D5B] bg-[#F0F9FA] shadow-xs"
                    : "border-[#E2ECEF] bg-white hover:border-[#0A7C86]/40 hover:bg-[#F4F9FA]"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div
                    className={`size-8 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#014D5B] text-white"
                        : "bg-[#F4F9FA] text-[#0A7C86]"
                    }`}
                  >
                    <Icon className="size-4" />
                  </div>
                  <span
                    className={`size-4 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "border-[#014D5B] bg-[#014D5B] text-white"
                        : "border-[#D7EDF4]"
                    }`}
                  >
                    {isSelected && <Check className="size-2.5 stroke-[3]" />}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#014D5B]">
                    {stay.label}
                  </h3>
                  <p className="text-[10px] text-[#4B6368] mt-0.5 line-clamp-1">
                    {stay.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Trip Activities / What do you want to experience? */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="flex items-center gap-2.5">
            <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
              <Sparkles className="size-4 text-[#FF6B00]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
                5. What do you want to experience?
              </h2>
              <p className="text-xs text-[#4B6368]">
                Pick the vibes and activities you want included in your itinerary.
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-block text-[11px] font-bold text-[#0A7C86] bg-[#F0F9FA] px-2.5 py-1 rounded-full border border-[#D7EDF4]">
            Multi-select ({experiences.length} chosen)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {EXPERIENCE_OPTIONS.map((exp) => {
            const isSelected = experiences.includes(exp.id);
            const Icon = exp.icon;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => toggleExperience(exp.id)}
                className={`p-3 rounded-xl text-left border-2 transition-all flex items-center gap-2.5 cursor-pointer ${
                  isSelected
                    ? "border-[#014D5B] bg-[#014D5B] text-white shadow-xs"
                    : "border-[#E2ECEF] bg-white text-[#333333] hover:border-[#0A7C86]/50 hover:bg-[#F4F9FA]"
                }`}
              >
                <div
                  className={`size-7 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-white/20 text-[#FFC247]"
                      : "bg-[#F0F9FA] text-[#0A7C86]"
                  }`}
                >
                  <Icon className="size-3.5" />
                </div>
                <span className="text-xs font-bold truncate">
                  {exp.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: Additional Information (Optional) */}
      <section className="rounded-2xl sm:rounded-3xl bg-white border-2 border-[#D7EDF4] p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#F0F6F8]">
          <div className="size-8 rounded-full bg-[#B9E6EA]/50 flex items-center justify-center text-[#014D5B]">
            <FileText className="size-4 text-[#FF6B00]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#014D5B]">
              6. Additional Information (Optional)
            </h2>
            <p className="text-xs text-[#4B6368]">
              Share your contact or any special requests, dietary needs, or preferences.
            </p>
          </div>
        </div>

        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {/* Name */}
            <div>
              <label
                htmlFor="userName"
                className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
              >
                Your Name <span className="text-[11px] font-normal text-[#4B6368]">(Optional)</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
                <input
                  id="userName"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F4F9FA] border border-[#D7EDF4] text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/60 focus:bg-white focus:outline-none focus:border-[#0A7C86] transition-all"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="userPhone"
                className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
              >
                Phone Number <span className="text-[11px] font-normal text-[#4B6368]">(Optional)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#0A7C86] pointer-events-none" />
                <input
                  id="userPhone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#F4F9FA] border border-[#D7EDF4] text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/60 focus:bg-white focus:outline-none focus:border-[#0A7C86] transition-all"
                />
              </div>
            </div>
          </div>

          {/* Special Requests textarea */}
          <div>
            <label
              htmlFor="specialRequests"
              className="block text-xs font-bold text-[#014D5B] uppercase tracking-wider mb-1.5"
            >
              Special Requests / Additional Details <span className="text-[11px] font-normal text-[#4B6368]">(Optional)</span>
            </label>
            <textarea
              id="specialRequests"
              rows={3}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. We would prefer a room with a mountain view, private cab, pure vegetarian meals..."
              className="w-full p-3.5 rounded-xl bg-[#F4F9FA] border border-[#D7EDF4] text-xs sm:text-sm text-[#333333] placeholder:text-[#4B6368]/60 focus:bg-white focus:outline-none focus:border-[#0A7C86] transition-all"
            />
          </div>
        </div>
      </section>

      {/* FINAL SUBMIT CTA */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#FFF7E6] border-2 border-[#FFC247]/60 p-6 sm:p-8 text-center shadow-md">
        <h3 className="text-xl sm:text-2xl font-black text-[#014D5B]">
          Ready to Bring Your Trip to Life?
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#4B6368] max-w-xl mx-auto leading-relaxed">
          Submit your preferences to generate your custom trip enquiry and discuss details directly with Moving Mania experts on WhatsApp.
        </p>

        <div className="mt-6 flex flex-col items-center">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#014D5B] hover:bg-[#FF6B00] text-white px-8 sm:px-12 py-4 text-sm sm:text-base font-extrabold shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer w-full sm:w-auto"
          >
            <MessageCircle className="size-5 fill-current" />
            <span>Plan My Trip</span>
            <ArrowRight className="size-4" />
          </button>

          <p className="mt-3 text-[11px] font-medium text-[#4B6368]">
            Instant WhatsApp connect · No automated spam · 100% personalized travel planning
          </p>
        </div>
      </div>
    </form>
  );
}
