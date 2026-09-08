import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";

const BLOGS = [
  {
    id: "meghalaya-guide",
    title: "Top Places to Visit in Meghalaya",
    date: "12 Mar 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df8?auto=format&fit=crop&w=800&q=80",
    category: "Destination Guide",
  },
  {
    id: "spiti-guide",
    title: "A Complete Guide to Spiti Valley",
    date: "28 Feb 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    category: "High Altitude",
  },
  {
    id: "vietnam-things-to-do",
    title: "Best Things to Do in Vietnam",
    date: "15 Feb 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
    category: "Travel Tips",
  },
  {
    id: "bali-best-time",
    title: "Best Time to Visit Bali",
    date: "02 Feb 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    category: "Seasonal Guide",
  },
];

export function RelatedBlogs() {
  return (
    <section
      aria-label="Related Blogs and Travel Guides"
      className="w-full bg-white py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#0A7C86] mb-1">
              <BookOpen className="size-3.5" />
              <span>Travel Journal</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#014D5B]">
              Related Blogs
            </h2>
          </div>

          <Link
            href="#journeys"
            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap"
          >
            <span>Read All →</span>
          </Link>
        </div>

        {/* 4 Cards: 4 columns on lg desktop, horizontal swipe on mobile */}
        <div className="overflow-x-auto pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="grid grid-flow-col lg:grid-flow-row lg:grid-cols-4 gap-5 sm:gap-6 min-w-max lg:min-w-0 px-1">
            {BLOGS.map((blog) => (
              <article
                key={blog.id}
                className="group flex flex-col w-[260px] sm:w-[280px] lg:w-auto rounded-[20px] bg-white border border-[#E2ECEF] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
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
                    <span>Read Article</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
