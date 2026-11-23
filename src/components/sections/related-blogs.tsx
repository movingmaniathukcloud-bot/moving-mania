import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";

const BLOGS = [
  {
    id: "meghalaya-guide",
    title: "Top Places to Visit in Meghalaya & Cherrapunjee",
    date: "12 Mar 2026",
    readTime: "5 min read",
    href: "/tours/meghalaya-kamakhya-6d",
    image:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80",
    category: "Destination Guide",
  },
  {
    id: "rajasthan-guide",
    title: "A Complete Guide to Rajasthan Forts & Desert Camps",
    date: "28 Feb 2026",
    readTime: "7 min read",
    href: "/tours/rajasthan-6n-7d",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    category: "Heritage Guide",
  },
  {
    id: "adi-kailash-guide",
    title: "Sacred Yatra Guide to Adi Kailash & Om Parvat",
    date: "15 Feb 2026",
    readTime: "6 min read",
    href: "/tours/adi-kailash-om-parvat-panchachulli-7d",
    image:
      "https://images.unsplash.com/photo-1608497582272-627e105265ab?auto=format&fit=crop&w=800&q=80",
    category: "Sacred Expedition",
  },
  {
    id: "kerala-best-time",
    title: "Best Time to Visit Kerala Backwaters & Kanyakumari",
    date: "02 Feb 2026",
    readTime: "4 min read",
    href: "/tours/kerala-kanyakumari-9d",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    category: "Seasonal Guide",
  },
];

export function RelatedBlogs() {
  return (
    <section
      id="stories"
      aria-label="Related Blogs and Travel Guides"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0A7C86] mb-1">
              <BookOpen className="size-3.5" />
              <span>Travel Journal</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
              Related Blogs &amp; Guides
            </h2>
          </div>

          <Link
            href="#journeys"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>Explore Tours →</span>
          </Link>
        </div>

        {/* 4 Cards: 4 columns on lg desktop, 2x2 grid on md tablet, horizontal swipe on mobile */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory md:overflow-visible">
          <div className="grid grid-flow-col md:grid-flow-row md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 min-w-max md:min-w-0 px-1 md:px-0">
            {BLOGS.map((blog) => (
              <Link
                key={blog.id}
                href={blog.href}
                className="group flex flex-col w-[260px] sm:w-[280px] md:w-auto rounded-[20px] bg-white border border-[#E2ECEF] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1 snap-start"
                aria-label={`Read guide for ${blog.title}`}
              >
                {/* Rounded Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0F9FA]">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 1024px) 280px, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold text-[#014D5B] shadow-xs">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 justify-between p-4 sm:p-5">
                  <div>
                    {/* Short Metadata & Reading Time */}
                    <div className="flex items-center gap-2.5 text-[11px] text-[#4B6368] mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="size-3 text-[#0A7C86]" />
                        {blog.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3 text-[#FF6B00]" />
                        {blog.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-sm sm:text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors line-clamp-2 leading-snug">
                      {blog.title}
                    </h3>
                  </div>

                  {/* Arrow CTA */}
                  <div className="mt-4 pt-3 border-t border-[#F0F6F8] flex items-center justify-between text-xs font-bold text-[#0A7C86] group-hover:text-[#FF6B00]">
                    <span>View Itinerary</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
