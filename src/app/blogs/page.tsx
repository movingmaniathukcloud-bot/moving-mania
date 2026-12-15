import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blogs-data";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export const metadata: Metadata = {
  title: "Travel Journal & Blogs",
  description:
    "In-depth MovingMania travel guides covering Manali & Kasol, Kashmir Valley, and Goa with local insights, food notes, and practical planning tips.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Travel Journal & Blogs | MovingMania",
    description:
      "In-depth MovingMania travel guides covering Manali & Kasol, Kashmir Valley, and Goa with local insights, food notes, and practical planning tips.",
    url: "/blogs",
    type: "website",
    images: BLOG_POSTS[0]?.image
      ? [{ url: BLOG_POSTS[0].image, width: 1200, height: 750, alt: "MovingMania Travel Blogs" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Travel Journal & Blogs | MovingMania",
    description:
      "In-depth MovingMania travel guides covering Manali & Kasol, Kashmir Valley, and Goa with local insights, food notes, and practical planning tips.",
  },
};

const BLOGS_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://movingmania.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blogs",
      item: "https://movingmania.in/blogs",
    },
  ],
};

export default function BlogsIndexPage() {
  return (
    <main className="flex min-h-full flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(BLOGS_BREADCRUMB_SCHEMA),
        }}
      />
      <section className="w-full bg-[#F4F9FA] border-b border-[#E2ECEF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0A7C86] mb-2">
              <BookOpen className="size-3.5" />
              <span>Travel Journal</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#014D5B]">
              MovingMania Blogs &amp; Guides
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#4B6368] leading-relaxed">
              Detailed field notes on rivers, valleys, heritage walks, regional tables,
              and seasonal travel across India.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {BLOG_POSTS.map((blog) => (
              <Link
                key={blog.slug}
                href={`/blogs/${blog.slug}`}
                className="group flex flex-col rounded-[22px] bg-white border border-[#E2ECEF] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0F9FA]">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-0.5 text-[10px] font-bold text-[#014D5B] shadow-xs">
                      {blog.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                  <div>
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

                    <h2 className="text-base sm:text-lg font-extrabold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors leading-snug">
                      {blog.title}
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm text-[#4B6368] line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#F0F6F8] flex items-center justify-between text-xs font-bold text-[#0A7C86] group-hover:text-[#FF6B00]">
                    <span>Read Full Article</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
