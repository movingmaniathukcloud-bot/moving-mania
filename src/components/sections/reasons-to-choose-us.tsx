import {
  ShieldCheck,
  Flag,
  Flame,
  Eye,
  Sparkles,
  Plane,
  Cloud,
} from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Safety comes first.",
    description:
      "Travel confidently with verified stays, reliable transport and certified captains.",
    iconColor: "text-[#014D5B]",
    iconBg: "bg-[#B9E6EA]",
  },
  {
    icon: Flag,
    title: "We're the greenest flag.",
    description:
      "Thoughtful planning, trusted partners and experiences designed around you.",
    iconColor: "text-[#0A7C86]",
    iconBg: "bg-[#D7EDF4]",
  },
  {
    icon: Flame,
    title: "Our Group Captains are fire.",
    description:
      "Part-guide, part-friend and always there to keep the good vibes rolling.",
    iconColor: "text-[#FF6B00]",
    iconBg: "bg-[#FFF2E6]",
  },
  {
    icon: Eye,
    title: "No hidden surprises.",
    description:
      "Clear pricing, transparent inclusions and dedicated support on ground.",
    iconColor: "text-[#014D5B]",
    iconBg: "bg-[#D7EDF4]",
  },
  {
    icon: Sparkles,
    title: "Vibe check comes first.",
    description:
      "Choose experiences and travel styles that match the way you want to travel.",
    iconColor: "text-[#F7931E]",
    iconBg: "bg-[#FFF7E6]",
  },
];

export function ReasonsToChooseUs() {
  return (
    <section
      aria-label="Reasons To Make Us Your Travel Bestie"
      className="relative w-full bg-[#B9E6EA] py-12 sm:py-16 overflow-hidden"
    >
      {/* Playful travel decorative accents: curved line, dotted path, airplane, cloud */}
      <svg
        className="pointer-events-none absolute inset-0 size-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 100,50 Q 500,200 900,40 T 1400,120"
          fill="none"
          stroke="#014D5B"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <circle cx="300" cy="120" r="4" fill="#FF6B00" />
        <circle cx="700" cy="120" r="5" fill="#014D5B" />
        <circle cx="1100" cy="80" r="4" fill="#FF6B00" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-12 text-[#014D5B] opacity-25 hidden md:block"
      >
        <Cloud className="size-8" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-16 text-[#014D5B] opacity-35 hidden md:block"
      >
        <Plane className="size-6 rotate-45" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#014D5B] block mb-1">
            Why Travellers Love Us
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#014D5B]">
            Reasons To Make Us Your Travel Bestie
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#014D5B]/80 font-medium">
            We obsess over the tiny details so you can focus on making memories.
          </p>
        </div>

        {/* 5 White Rounded Cards: 3 + 2 arrangement on Desktop, stacked on Mobile */}
        <div className="space-y-5 sm:space-y-6">
          {/* Top Row: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {REASONS.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[22px] bg-white p-6 shadow-sm border border-white/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div
                  className={`size-12 rounded-xl flex items-center justify-center ${item.iconBg} ${item.iconColor} mb-4 shadow-xs`}
                >
                  <item.icon className="size-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#014D5B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4B6368] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row: 2 Cards Centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:max-w-4xl md:mx-auto">
            {REASONS.slice(3, 5).map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-[22px] bg-white p-6 shadow-sm border border-white/60 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <div
                  className={`size-12 rounded-xl flex items-center justify-center ${item.iconBg} ${item.iconColor} mb-4 shadow-xs`}
                >
                  <item.icon className="size-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#014D5B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4B6368] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
