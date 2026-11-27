import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
} from "@/components/ui/social-icons";


export function ClosingFooter() {
  return (
    <footer className="w-full bg-[#FFF7E6] border-t border-[#FFC247]/30 text-[#333333] pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-[#E2ECEF]">
          {/* Col 1: Brand & Address (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-3 mb-3 group">
              <Image
                src="/images/logo-emblem.png"
                alt="Moving Mania"
                width={52}
                height={52}
                className="size-11 sm:size-12 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <div className="flex flex-col">
                <div className="text-xl sm:text-2xl font-black tracking-tight leading-none">
                  <span className="text-[#014D5B]">MOVING</span>
                  <span className="text-[#FF6B00] ml-1">MANIA</span>
                </div>
                <span className="text-[9.5px] tracking-widest uppercase font-bold text-[#0A7C86] mt-1">
                  Move Beyond Boundaries
                </span>
              </div>
            </Link>

            <p className="text-sm font-medium text-[#0A7C86] mb-4 italic">
              &ldquo;Move Beyond Boundaries.&rdquo;
            </p>

            <div className="text-xs text-[#4B6368] space-y-1.5 mt-1">
              <div className="flex items-center gap-2 text-[#014D5B] font-semibold">
                <MapPin className="size-3.5 text-[#FF6B00]" />
                <span>Address</span>
              </div>
              <p>Moving Mania Experiences Pvt. Ltd.</p>
              <p>Kolkata, West Bengal, India</p>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#014D5B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: "About Us", href: "/#manifesto" },
                { label: "Trips", href: "/#journeys" },
                { label: "Destinations", href: "/#destinations" },
                { label: "Customised Trips", href: "/custom-trip" },
                { label: "Blogs", href: "/#stories" },
                { label: "Merchandise", href: "/merchandise" },
                { label: "Privacy Policy", href: "/#faq" },
                { label: "Cancellation Policy", href: "/#faq" },
                { label: "Terms & Conditions", href: "/#faq" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 text-[#4B6368] hover:text-[#FF6B00] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="tel:+918100427407"
                  className="inline-block py-0.5 text-[#4B6368] hover:text-[#FF6B00] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Talk To Us (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#014D5B] mb-4">
              Talk To Us
            </h3>
            <ul className="space-y-3 text-xs">
              <li>
                <a
                  href="tel:+918100427407"
                  className="flex items-center gap-2 text-[#4B6368] hover:text-[#014D5B] transition-colors"
                >
                  <Phone className="size-3.5 text-[#0A7C86]" />
                  <span>+91 81004 27407</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@movingmania.com"
                  className="flex items-center gap-2 text-[#4B6368] hover:text-[#014D5B] transition-colors"
                >
                  <Mail className="size-3.5 text-[#0A7C86]" />
                  <span>hello@movingmania.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918100427407"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#4B6368] hover:text-[#014D5B] transition-colors"
                >
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span>WhatsApp: +91 81004 27407</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Follow Us (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#014D5B] mb-4">
              Follow Us
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                {
                  icon: InstagramIcon,
                  label: "Instagram",
                  href: "https://www.instagram.com/movingmania?jplx=bTY2cjkyZjk4aDJ4",
                },
                {
                  icon: FacebookIcon,
                  label: "Facebook",
                  href: "https://www.facebook.com/share/1CpoT4JPg1/",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex size-8 items-center justify-center rounded-full bg-white border border-[#E2ECEF] text-[#014D5B] hover:bg-[#FF6B00] hover:text-white transition-all shadow-xs"
                >
                  <item.icon className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Security Statement */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B6368]">
          <p>© 2026 Moving Mania. All rights reserved.</p>

          <div className="flex items-center gap-2 text-[11px] font-medium text-[#014D5B]">
            <ShieldCheck className="size-4 text-[#0A7C86]" />
            <span>Secure Payments • Trusted Travel Partners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
