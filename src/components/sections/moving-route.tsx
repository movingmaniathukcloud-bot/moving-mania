"use client";

import { useRef } from "react";
import { Navigation } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface Waypoint {
  id: string;
  name: string;
  coords: string;
  type: string;
  desktopX: number;
  desktopY: number;
  mobileX: number;
  mobileY: number;
}

const WAYPOINTS: Waypoint[] = [
  {
    id: "01",
    name: "ORIGIN",
    coords: "22.57° N, 88.36° E",
    type: "Departure",
    desktopX: 80,
    desktopY: 220,
    mobileX: 60,
    mobileY: 60,
  },
  {
    id: "02",
    name: "HIMALAYAN PASS",
    coords: "32.24° N, 78.03° E",
    type: "Alpine Waypoint",
    desktopX: 380,
    desktopY: 100,
    mobileX: 220,
    mobileY: 180,
  },
  {
    id: "03",
    name: "WESTERN GHATS",
    coords: "14.54° N, 74.31° E",
    type: "Transit Stop",
    desktopX: 680,
    desktopY: 240,
    mobileX: 80,
    mobileY: 340,
  },
  {
    id: "04",
    name: "LADAKH BASE",
    coords: "34.15° N, 77.57° E",
    type: "Arrival",
    desktopX: 960,
    desktopY: 120,
    mobileX: 240,
    mobileY: 480,
  },
];

export function MovingRoute() {
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 1. Reduced Motion Preference
      mm.add("(prefers-reduced-motion: reduce)", () => {
        // Render path and elements fully drawn without scrub
        if (desktopPathRef.current) {
          gsap.set(desktopPathRef.current, { strokeDashoffset: 0 });
        }
        if (mobilePathRef.current) {
          gsap.set(mobilePathRef.current, { strokeDashoffset: 0 });
        }
        gsap.set(".route-waypoint", { opacity: 1 });
        gsap.set(".route-title", { opacity: 1 });
        gsap.set(markerRef.current, { opacity: 0 });
      });

      // 2. Desktop Motion (≥ 768px)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const path = desktopPathRef.current;
        const marker = markerRef.current;
        if (!path || !marker) return;

        const pathLength = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        const progressProxy = { progress: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=120%",
            pin: stageRef.current,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // Background typography gentle focus reveal
        tl.fromTo(
          ".route-title",
          { opacity: 0.35, y: 30 },
          { opacity: 0.9, y: 0, ease: "power1.out", duration: 0.4 },
          0
        );

        // Path draw animation
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            ease: "none",
            duration: 1,
          },
          0
        );

        // Marker path interpolation
        tl.to(
          progressProxy,
          {
            progress: 1,
            ease: "none",
            duration: 1,
            onUpdate: () => {
              const currentLen = progressProxy.progress * pathLength;
              const point = path.getPointAtLength(currentLen);
              const nextPoint = path.getPointAtLength(
                Math.min(pathLength, currentLen + 3)
              );
              const angle =
                Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) *
                (180 / Math.PI);

              // Map SVG coordinates (viewBox 0 0 1080 340) to container percentage
              const leftPct = (point.x / 1080) * 100;
              const topPct = (point.y / 340) * 100;

              gsap.set(marker, {
                left: `${leftPct}%`,
                top: `${topPct}%`,
                rotation: angle,
                opacity: progressProxy.progress > 0.01 ? 1 : 0,
              });
            },
          },
          0
        );

        // Waypoints lighting up progressively
        tl.to(
          ".waypoint-0",
          { opacity: 1, scale: 1.05, duration: 0.15, ease: "power2.out" },
          0.05
        );
        tl.to(
          ".waypoint-1",
          { opacity: 1, scale: 1.05, duration: 0.15, ease: "power2.out" },
          0.35
        );
        tl.to(
          ".waypoint-2",
          { opacity: 1, scale: 1.05, duration: 0.15, ease: "power2.out" },
          0.65
        );
        tl.to(
          ".waypoint-3",
          { opacity: 1, scale: 1.05, duration: 0.15, ease: "power2.out" },
          0.9
        );
      });

      // 3. Mobile Motion (< 768px)
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const path = mobilePathRef.current;
        const marker = markerRef.current;
        if (!path || !marker) return;

        const pathLength = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        const progressProxy = { progress: 0 };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=100%",
            pin: stageRef.current,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        tl.to(
          path,
          {
            strokeDashoffset: 0,
            ease: "none",
            duration: 1,
          },
          0
        );

        tl.to(
          progressProxy,
          {
            progress: 1,
            ease: "none",
            duration: 1,
            onUpdate: () => {
              const currentLen = progressProxy.progress * pathLength;
              const point = path.getPointAtLength(currentLen);
              const nextPoint = path.getPointAtLength(
                Math.min(pathLength, currentLen + 3)
              );
              const angle =
                Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) *
                (180 / Math.PI);

              const leftPct = (point.x / 320) * 100;
              const topPct = (point.y / 560) * 100;

              gsap.set(marker, {
                left: `${leftPct}%`,
                top: `${topPct}%`,
                rotation: angle,
                opacity: progressProxy.progress > 0.01 ? 1 : 0,
              });
            },
          },
          0
        );

        tl.to(".waypoint-mobile-0", { opacity: 1, duration: 0.15 }, 0.05);
        tl.to(".waypoint-mobile-1", { opacity: 1, duration: 0.15 }, 0.35);
        tl.to(".waypoint-mobile-2", { opacity: 1, duration: 0.15 }, 0.65);
        tl.to(".waypoint-mobile-3", { opacity: 1, duration: 0.15 }, 0.9);
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="transit-route"
      aria-label="Transit Route"
      className="relative w-full border-t border-border/70 bg-background"
    >
      {/* Pinned Stage Container */}
      <div
        ref={stageRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-4 py-8 sm:px-8 sm:py-12 lg:px-12"
      >
        {/* Top Masthead Row */}
        <div className="flex items-center justify-between border-b border-border/70 pb-4 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-accent">
              MM / ROUTE 07
            </span>
            <span className="text-border/80" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Transit Corridor
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <span className="hidden sm:inline">STATUS: IN MOTION</span>
            <span className="size-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(217,91,48,0.8)]" />
          </div>
        </div>

        {/* Central Visual Composition */}
        <div className="relative my-auto flex w-full flex-col items-center justify-center py-6 sm:py-10">
          {/* Large Background Typography */}
          <div className="route-title select-none text-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-accent sm:text-sm">
              TRANSIT &bull; EVERY ROUTE HAS A STORY
            </p>
            <h2 className="font-heading text-6xl font-normal leading-[0.88] tracking-tight text-foreground/90 sm:text-8xl md:text-9xl lg:text-[10.5rem]">
              KEEP
              <br />
              <span className="italic text-brand-accent">MOVING.</span>
            </h2>
          </div>

          {/* Route Canvas Stage (Desktop: 1080x340) */}
          <div className="relative mt-2 hidden w-full max-w-5xl md:block">
            <svg
              viewBox="0 0 1080 340"
              fill="none"
              className="w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Ghost Guide Track */}
              <path
                d="M 80,220 C 240,60 380,100 520,180 C 660,260 820,80 960,120"
                stroke="currentColor"
                className="text-border/60"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />

              {/* Animated Progress Route Line */}
              <path
                ref={desktopPathRef}
                d="M 80,220 C 240,60 380,100 520,180 C 660,260 820,80 960,120"
                stroke="oklch(0.62 0.17 45)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Desktop Waypoints */}
            {WAYPOINTS.map((wp, idx) => {
              const leftPct = (wp.desktopX / 1080) * 100;
              const topPct = (wp.desktopY / 340) * 100;

              return (
                <div
                  key={wp.id}
                  className={`route-waypoint waypoint-${idx} absolute -translate-x-1/2 -translate-y-1/2 opacity-35 transition-opacity`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                >
                  <div className="relative flex flex-col items-center">
                    <div className="flex size-6 items-center justify-center rounded-full border border-brand-accent/50 bg-background shadow-xs">
                      <div className="size-2 rounded-full bg-brand-accent" />
                    </div>

                    <div className="mt-2 whitespace-nowrap text-center font-mono text-[10px]">
                      <span className="block font-semibold tracking-wider text-foreground">
                        {wp.name}
                      </span>
                      <span className="block text-[9px] text-muted-foreground">
                        {wp.coords}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Route Canvas Stage (Mobile: 320x560) */}
          <div className="relative mt-4 w-full max-w-xs md:hidden">
            <svg
              viewBox="0 0 320 560"
              fill="none"
              className="w-full overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 60,60 C 180,120 220,180 180,260 C 140,340 80,340 120,420 C 160,500 240,460 240,480"
                stroke="currentColor"
                className="text-border/60"
                strokeWidth="1.5"
                strokeDasharray="4 6"
              />

              <path
                ref={mobilePathRef}
                d="M 60,60 C 180,120 220,180 180,260 C 140,340 80,340 120,420 C 160,500 240,460 240,480"
                stroke="oklch(0.62 0.17 45)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Mobile Waypoints */}
            {WAYPOINTS.map((wp, idx) => {
              const leftPct = (wp.mobileX / 320) * 100;
              const topPct = (wp.mobileY / 560) * 100;

              return (
                <div
                  key={`mob-${wp.id}`}
                  className={`route-waypoint waypoint-mobile-${idx} absolute -translate-x-1/2 -translate-y-1/2 opacity-35`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                >
                  <div className="flex items-center gap-2">
                    <div className="size-2 rounded-full bg-brand-accent shadow-xs" />
                    <span className="font-mono text-[9px] font-medium tracking-wider text-foreground">
                      {wp.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Travelling Expedition Marker */}
          <div
            ref={markerRef}
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity"
            style={{ left: "0%", top: "0%" }}
          >
            <div className="flex size-7 items-center justify-center rounded-full border border-brand-accent bg-background text-brand-accent shadow-md">
              <Navigation className="size-3.5 fill-brand-accent" />
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4 font-mono text-[11px] text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>DEPARTURE: 22.5726° N</span>
            <span className="text-border/80">•</span>
            <span>ARRIVAL: 34.1526° N</span>
          </div>

          <span className="uppercase tracking-[0.16em]">
            CONTINUOUS EXPEDITION CORRIDOR &bull; SCROLL TO NAVIGATE &darr;
          </span>
        </div>
      </div>
    </section>
  );
}
