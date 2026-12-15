"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const HERO_VIDEO_URL =
  "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/VID_20261202_221203_192_bsl.mp4";

const HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2400&q=85";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Detect reduced-motion preference safely on client to avoid hydration mismatches
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  // Ensure muted autoplay initiates reliably and handle playback failures gracefully
  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion || hasVideoError) return;

    video.muted = isMutedRef.current;
    if (video.readyState >= 2) {
      setIsVideoReady(true);
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        setHasVideoError(true);
      });
    }
  }, [prefersReducedMotion, hasVideoError]);

  // Subtle cinematic entrance animation (skipped under prefers-reduced-motion)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-editorial", {
          opacity: 0,
          y: 20,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
        });
      });
    },
    { scope: containerRef }
  );

  const toggleMute = () => {
    const nextMuted = !isMuted;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const showVideo = !prefersReducedMotion && !hasVideoError;

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative w-full min-h-[max(520px,calc(100svh-6.6rem))] md:min-h-[max(560px,calc(100svh-11rem))] flex items-center overflow-hidden bg-[#014D5B]"
    >
      {/* Background Media Layer (Fallback Image + Cinematic Video) */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={HERO_FALLBACK_IMAGE}
          alt="Scenic road trip across Himalayan mountain valleys in India with MovingMania"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />

        {showVideo && (
          <video
            ref={videoRef}
            src={HERO_VIDEO_URL}
            poster={HERO_FALLBACK_IMAGE}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setIsVideoReady(true)}
            onCanPlay={() => setIsVideoReady(true)}
            onPlaying={() => setIsVideoReady(true)}
            onError={() => setHasVideoError(true)}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              isVideoReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>

      {/* Dramatic Cinematic Dark Gradient Overlays (left-to-right + bottom) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/80 via-black/45 to-black/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-transparent to-black/30"
        aria-hidden="true"
      />

      {/* Main Left-Aligned Editorial Content */}
      <div className="relative z-10 w-full mx-auto max-w-7xl px-5 min-[380px]:px-6 sm:px-8 lg:px-10 pt-8 pb-24 sm:pt-14 sm:pb-24">
        <div className="max-w-2xl">
          {/* Eyebrow Text */}
          <p className="hero-editorial text-[10.5px] min-[380px]:text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-white/85 mb-3 sm:mb-4">
            GROUP TRIPS &nbsp;&middot;&nbsp; ROAD TRIPS &nbsp;&middot;&nbsp; EXPERIENCES
          </p>

          {/* Editorial Main Heading */}
          <h1 className="hero-editorial font-sans text-[44px] min-[380px]:text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[0.98] drop-shadow-md">
            <span className="text-white">Moving</span>
            <span className="text-[#F7931E]">Mania</span>
          </h1>

          {/* Supporting Copy */}
          <p className="hero-editorial mt-4 sm:mt-6 max-w-xl text-sm sm:text-lg md:text-xl font-normal text-white/90 leading-relaxed drop-shadow-sm">
            Travel with a bunch of like-minded people and create unforgettable
            memories.
          </p>

          {/* Minimal, Elegant CTA Buttons */}
          <div className="hero-editorial mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#journeys"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B00] hover:bg-[#F7931E] text-white px-6 py-3 sm:px-8 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wide shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Tours</span>
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/custom-trip"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-black/25 hover:bg-white/15 hover:border-white text-white backdrop-blur-sm px-6 py-3 sm:px-8 sm:py-3.5 text-xs sm:text-sm font-semibold tracking-wide transition-all hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Plan Your Trip</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Centered Scroll Indicator + Sound Toggle */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-7 z-20 px-4 sm:px-8 lg:px-10">
        <div className="relative mx-auto max-w-7xl flex items-center justify-center">
          <a
            href="#destinations"
            aria-label="Scroll to explore MovingMania destinations"
            className="pointer-events-auto inline-flex flex-col items-center gap-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md px-2 py-1"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="size-4 animate-bounce motion-reduce:animate-none" />
          </a>

          {showVideo && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
              aria-pressed={!isMuted}
              className="pointer-events-auto absolute left-0 inline-flex size-9 sm:size-10 items-center justify-center rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/25 backdrop-blur-md transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              {isMuted ? (
                <VolumeX className="size-4" />
              ) : (
                <Volume2 className="size-4" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
