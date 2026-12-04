import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs-data";

interface BlogCardItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  href: string;
  image: string;
  category: string;
  ctaLabel: string;
}

const BLOGS: BlogCardItem[] = BLOG_POSTS.map((post) => ({
  id: post.slug,
  title: post.title,
  date: post.date,
  readTime: post.readTime,
  href: `/blogs/${post.slug}`,
  image: post.image,
  category: post.category,
  ctaLabel: "Read Article",
}));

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

          <div className="flex items-center gap-4 self-start sm:self-auto">
            <Link
              href="/blogs"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#014D5B] hover:text-[#FF6B00] transition-colors whitespace-nowrap"
            >
              <span>All Blogs →</span>
            </Link>
            <Link
              href="#journeys"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF6B00] hover:text-[#014D5B] transition-colors whitespace-nowrap"
            >
              <span>Explore Tours →</span>
            </Link>
          </div>
        </div>

        {/* Cards: horizontal swipe on mobile, 2 columns on md tablet, 3 columns on lg desktop */}
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory md:overflow-visible">
          <div className="grid grid-flow-col md:grid-flow-row md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 min-w-max md:min-w-0 px-1 md:px-0">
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
                    <span>{blog.ctaLabel}</span>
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
