import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Compass,
  HelpCircle,
} from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/lib/blogs-data";
import { ClosingFooter } from "@/components/sections/closing-footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Travel Guide Not Found",
    };
  }

  const cleanTitle = blog.seoTitle.replace(/\s*\|\s*Movingmania$/i, "");

  return {
    title: cleanTitle,
    description: blog.metaDescription,
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      title: `${cleanTitle} | MovingMania`,
      description: blog.metaDescription,
      url: `/blogs/${blog.slug}`,
      type: "article",
      images: [
        {
          url: blog.image,
          width: 1200,
          height: 750,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cleanTitle} | MovingMania`,
      description: blog.metaDescription,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const tocSections = blog.sections.filter((s) => Boolean(s.heading));
  const otherBlogs = BLOG_POSTS.filter((p) => p.slug !== blog.slug);
  const faqItems = blog.sections.flatMap((s) => s.faqs ?? []);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: blog.title,
        description: blog.metaDescription,
        image: blog.image,
        url: `https://movingmania.in/blogs/${blog.slug}`,
        author: {
          "@type": "Organization",
          name: "MovingMania",
        },
        publisher: {
          "@type": "Organization",
          name: "MovingMania",
          logo: {
            "@type": "ImageObject",
            url: "https://movingmania.in/images/logo.png",
          },
        },
      },
      {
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
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: `https://movingmania.in/blogs/${blog.slug}`,
          },
        ],
      },
      ...(faqItems.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqItems.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="flex min-h-full flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      {/* Top Breadcrumb + Hero Header */}
      <section className="w-full bg-[#F4F9FA] border-b border-[#E2ECEF] pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4B6368] mb-5"
          >
            <Link href="/" className="hover:text-[#014D5B] transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3.5 text-[#0A7C86]" />
            <Link
              href="/blogs"
              className="hover:text-[#014D5B] transition-colors"
            >
              Blogs
            </Link>
            <ChevronRight className="size-3.5 text-[#0A7C86]" />
            <span className="text-[#014D5B] font-semibold line-clamp-1">
              {blog.title}
            </span>
          </nav>

          {/* Meta Tags */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#014D5B] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <BookOpen className="size-3" />
              <span>{blog.category}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B6368]">
              <Calendar className="size-3.5 text-[#0A7C86]" />
              {blog.date}
            </span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B6368]">
              <Clock className="size-3.5 text-[#FF6B00]" />
              {blog.readTime}
            </span>
            <span className="text-[#CBD5E1] hidden sm:inline">•</span>
            <span className="hidden sm:inline text-xs font-medium text-[#4B6368]">
              {blog.wordCount}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#014D5B] leading-tight">
            {blog.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-[#4B6368] leading-relaxed max-w-3xl">
            {blog.metaDescription}
          </p>

          {/* Cover Image */}
          <div className="relative mt-7 sm:mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E2ECEF] bg-[#014D5B] shadow-md">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Main Article Body + Quick Section Jump */}
      <article className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Contents & Package Links on Desktop */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-2xl bg-[#F4F9FA] border border-[#E2ECEF] p-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#014D5B] mb-3">
                In This Guide
              </h2>
              <nav aria-label="Article sections">
                <ul className="space-y-1.5 text-xs">
                  {tocSections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-1 text-[#4B6368] hover:text-[#FF6B00] font-medium transition-colors leading-snug"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="rounded-2xl bg-[#014D5B] text-white p-5 shadow-sm">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFC247] mb-2">
                <Compass className="size-3.5" />
                <span>Plan With MovingMania</span>
              </div>
              <p className="text-sm font-bold leading-snug mb-4">
                Ready to experience this route with our travel captains?
              </p>
              <div className="flex flex-col gap-2.5">
                <Link
                  href={blog.packageHref}
                  className="inline-flex items-center justify-between gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-4 py-2.5 text-xs font-bold transition-colors"
                >
                  <span>{blog.packageLabel}</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
                <Link
                  href={blog.enquiryHref}
                  className="inline-flex items-center justify-between gap-2 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 px-4 py-2.5 text-xs font-semibold transition-colors"
                >
                  <span>{blog.enquiryLabel}</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Main Article Prose */}
          <div className="lg:col-span-8 space-y-10">
            {blog.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                {section.heading && (
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#014D5B] pt-2 border-t border-[#F0F6F8]">
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] sm:text-base text-[#333333] leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.faqs && section.faqs.length > 0 && (
                  <div className="mt-4 space-y-4">
                    {section.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="rounded-2xl bg-[#F4F9FA] border border-[#E2ECEF] p-5"
                      >
                        <h3 className="flex items-start gap-2 text-base font-bold text-[#014D5B] mb-2">
                          <HelpCircle className="size-4 text-[#FF6B00] shrink-0 mt-1" />
                          <span>{faq.question}</span>
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#4B6368] leading-relaxed pl-6">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Bottom Callout CTA */}
            <div className="rounded-2xl bg-[#FFF7E6] border border-[#FFC247]/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#014D5B]">
                  {blog.packageLabel}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#4B6368]">
                  Explore fixed departures or customise this route with MovingMania.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href={blog.packageHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-5 py-2.5 text-xs font-bold transition-colors"
                >
                  <span>View Package</span>
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href={blog.enquiryHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F0F9FA] text-[#014D5B] border border-[#D7EDF4] px-5 py-2.5 text-xs font-bold transition-colors"
                >
                  <span>{blog.enquiryLabel}</span>
                </Link>
              </div>
            </div>

            {/* Back link */}
            <div className="pt-4 border-t border-[#E2ECEF] flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/#stories"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#014D5B] hover:text-[#FF6B00] transition-colors"
              >
                <ArrowLeft className="size-4" />
                <span>Back to Blogs</span>
              </Link>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A7C86] hover:text-[#FF6B00] transition-colors"
              >
                <span>All Travel Guides</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* More Guides Section */}
      {otherBlogs.length > 0 && (
        <section
          aria-label="More Travel Guides"
          className="w-full bg-[#F4F9FA] border-t border-[#E2ECEF] py-12"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#014D5B] mb-6">
              More MovingMania Travel Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherBlogs.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blogs/${item.slug}`}
                  className="group flex flex-col rounded-2xl bg-white border border-[#E2ECEF] overflow-hidden shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#014D5B]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0A7C86]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-[#014D5B] group-hover:text-[#FF6B00] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#4B6368] line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs font-bold text-[#FF6B00]">
                      <span>Read Full Guide</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingFooter />
      <FloatingWhatsApp />
    </main>
  );
}
