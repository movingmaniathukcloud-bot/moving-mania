import {
  ShieldCheck,
  CreditCard,
  CalendarX2,
  ArrowLeftRight,
  Headphones,
  Plane,
} from "lucide-react";

const CONFIDENCE_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Secure Your Spot",
    description: "Pay a minimal token to lock in your preferred trip dates.",
    iconColor: "text-[#014D5B]",
    iconBg: "bg-[#B9E6EA]/60",
  },
  {
    icon: CreditCard,
    title: "Easy Payment Options",
    description: "Zero-stress flexible installments and zero-cost EMI plans.",
    iconColor: "text-[#FF6B00]",
    iconBg: "bg-[#FFF2E6]",
  },
  {
    icon: CalendarX2,
    title: "Flexible Cancellation",
    description: "Transparent, traveller-friendly cancellation guidelines.",
    iconColor: "text-[#0A7C86]",
    iconBg: "bg-[#D7EDF4]",
  },
  {
    icon: ArrowLeftRight,
    title: "Easy Rescheduling",
    description: "Sudden plan shift? Easily transfer to another upcoming batch.",
    iconColor: "text-[#F7931E]",
    iconBg: "bg-[#FFF2E6]",
  },
  {
    icon: Headphones,
    title: "24×7 Traveller Support",
    description: "Dedicated trip concierge on call before, during, and after.",
    iconColor: "text-[#014D5B]",
    iconBg: "bg-[#B9E6EA]/60",
  },
];

export function BookWithConfidence() {
  return (
    <section
      aria-label="Book With Confidence"
      className="relative w-full bg-[#FFF7E6] border-y border-[#FFC247]/30 py-12 sm:py-16 overflow-hidden"
    >
      {/* Subtle travel background curves and plane */}
      <svg
        className="pointer-events-none absolute inset-0 size-full opacity-15"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 50,40 Q 400,120 750,40 T 1400,100"
          fill="none"
          stroke="#0A7C86"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <circle cx="400" cy="80" r="3" fill="#FF6B00" />
        <circle cx="950" cy="50" r="3" fill="#0A7C86" />
      </svg>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 right-10 text-[#0A7C86] opacity-25 hidden md:block"
      >
        <Plane className="size-5 rotate-12" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0A7C86] block mb-1">
            Hassle-Free Experience
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#014D5B]">
            Book With Confidence
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6368]">
            We make booking transparent, risk-free, and as flexible as your wanderlust.
          </p>
        </div>

        {/* 5 Clean Benefits: Responsive 5-column grid without heavy card borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {CONFIDENCE_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center sm:items-start text-center sm:text-left rounded-2xl bg-white/70 backdrop-blur-xs p-5 sm:p-6 border border-[#E8DFC9]/70 shadow-xs hover:bg-white hover:shadow-sm transition-all sm:last:col-span-2 lg:last:col-span-1"
            >
              <div
                className={`size-12 rounded-xl flex items-center justify-center ${benefit.iconBg} ${benefit.iconColor} mb-4 shrink-0 shadow-xs`}
              >
                <benefit.icon className="size-6" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#014D5B]">
                {benefit.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#4B6368] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Disclaimer Bottom Right */}
        <div className="mt-6 text-right">
          <span className="text-[11px] text-[#4B6368]/80 italic">
            *Terms &amp; conditions apply
          </span>
        </div>
      </div>
    </section>
  );
}
