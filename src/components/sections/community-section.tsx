import { Users, Star, Camera } from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/ui/social-icons";


export function CommunitySection() {
  return (
    <section
      aria-label="Moving Mania Community"
      className="w-full bg-[#FFF7E6] py-12 sm:py-16 border-y border-[#FFC247]/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          {/* Tag */}
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B00] mb-2">
            Join The Tribe
          </span>

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#014D5B] leading-tight">
            Thousands of travel moments.<br />
            <span className="text-[#0A7C86]">One Moving Mania community.</span>
          </h2>

          {/* Subtext */}
          <p className="mt-3 text-xs sm:text-sm text-[#4B6368] leading-relaxed">
            Follow the journey, discover new places and see where we&apos;re moving next.
            Tag us to be featured on our community feed.
          </p>

          {/* 3 Compact Statistics */}
          <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-8 w-full max-w-md py-4 px-3 sm:px-6 rounded-2xl bg-white border border-[#E2ECEF] shadow-xs">
            <div>
              <div className="flex items-center justify-center gap-1 text-[#014D5B] mb-0.5">
                <Users className="size-3.5 sm:size-4 text-[#0A7C86] shrink-0" />
                <span className="text-sm sm:text-lg font-bold">50K+</span>
              </div>
              <span className="text-[11px] text-[#4B6368]">Travellers</span>
            </div>

            <div className="border-x border-[#E2ECEF] px-1">
              <div className="flex items-center justify-center gap-1 text-[#014D5B] mb-0.5">
                <Star className="size-3.5 sm:size-4 fill-[#FFC247] text-[#FFC247] shrink-0" />
                <span className="text-sm sm:text-lg font-bold">4.9/5</span>
              </div>
              <span className="text-[11px] text-[#4B6368]">Rating</span>
            </div>

            <div>
              <div className="flex items-center justify-center gap-1 text-[#014D5B] mb-0.5">
                <Camera className="size-3.5 sm:size-4 text-[#FF6B00] shrink-0" />
                <span className="text-sm sm:text-lg font-bold">100+</span>
              </div>
              <span className="text-[11px] text-[#4B6368]">Moments</span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {[
              { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
              { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
              { icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com" },
              { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
              { icon: TwitterIcon, label: "X", href: "https://x.com" },
            ].map((social) => (

              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full bg-white border border-[#E2ECEF] text-[#014D5B] hover:bg-[#014D5B] hover:text-white transition-all shadow-xs"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
