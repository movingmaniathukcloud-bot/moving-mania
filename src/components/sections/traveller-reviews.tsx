import Image from "next/image";
import { Star, MapPin } from "lucide-react";

const REVIEWS = [
  {
    name: "Yash",
    destination: "Meghalaya + Kamakhya",
    text: "This was my first group trip and I honestly didn't expect to make so many friends. Cherrapunjee waterfalls and Dawki boating felt effortless.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Disha",
    destination: "Rajasthan Heritage",
    text: "Travelling with Moving Mania, safety was our top priority. The desert camp night in Jaisalmer and palace tours were completely comfortable and looked after.",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Rahul",
    destination: "Adi Kailash & Om Parvat",
    text: "Seeing Om Parvat and the snow peaks at sunrise was unreal. Seamless stays, top-tier route coordination, and genuine conversations around the bonfire.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    name: "Ananya",
    destination: "Kerala – Kanyakumari",
    text: "A balanced trip with scenic Munnar tea estate walks and peaceful Kanyakumari sunrise. I found my lifelong travel buddies here.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
  },
];

export function TravellerReviews() {
  return (
    <section
      id="reviews"
      aria-label="Reviews From Our Travellers"
      className="w-full bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0A7C86] block mb-1">
            Community Love
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#014D5B]">
            Reviews From Our Travellers
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#4B6368]">
            Real people. Real journeys. Real stories.
          </p>
        </div>

        {/* 2 × 2 Grid on Desktop, Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col sm:flex-row gap-5 rounded-[20px] bg-white p-6 sm:p-7 border border-[#E2ECEF] shadow-xs hover:shadow-md transition-all"
            >
              {/* Traveller Image */}
              <div className="shrink-0 flex items-center sm:items-start gap-3">
                <div className="relative size-14 sm:size-16 rounded-full overflow-hidden border-2 border-[#B9E6EA] shadow-xs">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="sm:hidden">
                  <h3 className="text-base font-bold text-[#014D5B]">
                    {review.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#0A7C86] mt-0.5">
                    <MapPin className="size-3 text-[#FF6B00]" />
                    {review.destination}
                  </span>
                </div>
              </div>

              {/* Review Body */}
              <div className="flex flex-col flex-1 justify-between">
                <div>
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1 mb-2.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="size-4 fill-[#FFC247] text-[#FFC247]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                {/* Desktop Name & Destination Badge */}
                <div className="mt-4 pt-3 border-t border-[#F0F6F8] hidden sm:flex items-center justify-between">
                  <span className="font-bold text-sm text-[#014D5B]">
                    {review.name}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FA] px-3 py-1 text-xs font-semibold text-[#0A7C86] border border-[#D7EDF4]">
                    <MapPin className="size-3 text-[#FF6B00]" />
                    {review.destination}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
