"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const STORY_DURATION_MS = 5000;
const CAROUSEL_SPEED_PX_PER_SEC = 42;
const EXIT_TRANSITION_MS = 180;

const STORY_PHOTOS = [
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/IMG-20260326-WA0026.jpg",
    alt: "movingmania travellers group memory 1",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/20261102_101501.jpg",
    alt: "movingmania travellers group memory 2",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/20261031_093012.jpg",
    alt: "movingmania travellers group memory 3",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/20261120_160411.jpg",
    alt: "movingmania travellers group memory 4",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/IMG-20260326-WA0024.jpg",
    alt: "movingmania travellers group memory 5",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/IMG-20260525-WA0065.jpg",
    alt: "movingmania travellers group memory 6",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/IMG-20260326-WA0012.jpg",
    alt: "movingmania travellers group memory 7",
  },
  {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/20261120_160411.jpg",
    alt: "movingmania travellers group memory 8",
  },

   {
    src: "https://ik.imagekit.io/2fzy1jvk1/Tour%20Location%20images%20/Group%20picture/IMG-20260525-WA0070.jpg",
    alt: "movingmania travellers group memory 9",
  },
] as const;

const CAROUSEL_COPIES = [0, 1, 2] as const;

export function PhotoStoryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetCardRef = useRef<HTMLButtonElement>(null);
  const secondSetCardRef = useRef<HTMLButtonElement>(null);
  const singleSetWidthRef = useRef(0);
  const scrollFloatRef = useRef(0);
  const isAutoScrollingRef = useRef(false);
  const touchResumeTimerRef = useRef<number | null>(null);
  const carouselPointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Story viewer state
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isEntered, setIsEntered] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const progressFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const elapsedMsRef = useRef(0);
  const storyTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeStoryRef = useRef(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const isViewerOpen = activeIndex !== null;

  // Track reduced-motion preference & tab visibility
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    updateReducedMotion();
    mediaQuery.addEventListener("change", updateReducedMotion);

    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      mediaQuery.removeEventListener("change", updateReducedMotion);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Measure single-set width and position carousel at middle copy for seamless bi-directional scrolling
  useEffect(() => {
    const measureAndCenter = () => {
      const track = trackRef.current;
      const first = firstSetCardRef.current;
      const second = secondSetCardRef.current;
      if (!track || !first || !second) return;

      const setWidth = second.offsetLeft - first.offsetLeft;
      if (setWidth <= 0) return;

      const prevWidth = singleSetWidthRef.current;
      singleSetWidthRef.current = setWidth;

      if (prevWidth === 0) {
        isAutoScrollingRef.current = true;
        track.scrollLeft = setWidth;
        scrollFloatRef.current = setWidth;
        requestAnimationFrame(() => {
          isAutoScrollingRef.current = false;
        });
      }
    };

    measureAndCenter();
    window.addEventListener("resize", measureAndCenter);
    return () => window.removeEventListener("resize", measureAndCenter);
  }, []);

  // Continuous seamless auto-scroll loop
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isHovered ||
      isTouching ||
      isTabHidden ||
      isViewerOpen
    ) {
      return;
    }

    let rafId = 0;
    let lastTimestamp: number | null = null;

    const tick = (now: number) => {
      const track = trackRef.current;
      const setWidth = singleSetWidthRef.current;

      if (track && setWidth > 0) {
        if (lastTimestamp !== null) {
          const dtSec = Math.min((now - lastTimestamp) / 1000, 0.05);
          let nextPos = scrollFloatRef.current + CAROUSEL_SPEED_PX_PER_SEC * dtSec;

          if (nextPos >= setWidth * 2) {
            nextPos -= setWidth;
          } else if (nextPos < setWidth) {
            nextPos += setWidth;
          }

          scrollFloatRef.current = nextPos;
          isAutoScrollingRef.current = true;
          track.scrollLeft = nextPos;
        }
        lastTimestamp = now;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      isAutoScrollingRef.current = false;
    };
  }, [prefersReducedMotion, isHovered, isTouching, isTabHidden, isViewerOpen]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (touchResumeTimerRef.current !== null) {
        window.clearTimeout(touchResumeTimerRef.current);
      }
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleTrackScroll = () => {
    if (isAutoScrollingRef.current) {
      isAutoScrollingRef.current = false;
      return;
    }
    const track = trackRef.current;
    const setWidth = singleSetWidthRef.current;
    if (!track || setWidth <= 0) return;

    if (track.scrollLeft >= setWidth * 2) {
      isAutoScrollingRef.current = true;
      track.scrollLeft -= setWidth;
      requestAnimationFrame(() => {
        isAutoScrollingRef.current = false;
      });
    } else if (track.scrollLeft <= 4) {
      isAutoScrollingRef.current = true;
      track.scrollLeft += setWidth;
      requestAnimationFrame(() => {
        isAutoScrollingRef.current = false;
      });
    }

    scrollFloatRef.current = track.scrollLeft;
  };

  const handleTouchStart = () => {
    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
      touchResumeTimerRef.current = null;
    }
    setIsTouching(true);
  };

  const handleTouchEnd = () => {
    if (touchResumeTimerRef.current !== null) {
      window.clearTimeout(touchResumeTimerRef.current);
    }
    touchResumeTimerRef.current = window.setTimeout(() => {
      if (trackRef.current) {
        scrollFloatRef.current = trackRef.current.scrollLeft;
      }
      setIsTouching(false);
    }, 900);
  };

  const closeViewer = useCallback(() => {
    if (activeIndex === null || isClosing) return;

    if (prefersReducedMotion) {
      setActiveIndex(null);
      setIsClosing(false);
      setIsEntered(false);
      lastTriggerRef.current?.focus();
      return;
    }

    setIsClosing(true);
    setIsEntered(false);
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveIndex(null);
      setIsClosing(false);
      closeTimeoutRef.current = null;
      lastTriggerRef.current?.focus();
    }, EXIT_TRANSITION_MS);
  }, [activeIndex, isClosing, prefersReducedMotion]);

  const openViewer = (index: number, triggerEl: HTMLElement) => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    lastTriggerRef.current = triggerEl;
    elapsedMsRef.current = 0;
    setIsClosing(false);
    setActiveIndex(index);
    if (prefersReducedMotion) {
      setIsEntered(true);
    } else {
      setIsEntered(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsEntered(true));
      });
    }
  };

  const goNext = useCallback(() => {
    if (activeIndex === null || isClosing) return;
    elapsedMsRef.current = 0;
    if (activeIndex < STORY_PHOTOS.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else {
      closeViewer();
    }
  }, [activeIndex, isClosing, closeViewer]);

  const goPrev = useCallback(() => {
    if (activeIndex === null || isClosing) return;
    elapsedMsRef.current = 0;
    const currentFill = progressFillRefs.current[activeIndex];
    if (currentFill) {
      currentFill.style.transform = "scaleX(0)";
    }
    if (activeIndex > 0) {
      const prevFill = progressFillRefs.current[activeIndex - 1];
      if (prevFill) {
        prevFill.style.transform = "scaleX(0)";
      }
      setActiveIndex(activeIndex - 1);
    }
  }, [activeIndex, isClosing]);

  // Lock background page scroll (including Lenis wheel/touch) and move focus to close button
  useEffect(() => {
    if (!isViewerOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const preventWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const preventTouchMove = (e: TouchEvent) => {
      e.preventDefault();
    };

    window.addEventListener("wheel", preventWheel, {
      capture: true,
      passive: false,
    });
    window.addEventListener("touchmove", preventTouchMove, {
      capture: true,
      passive: false,
    });

    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("wheel", preventWheel, { capture: true });
      window.removeEventListener("touchmove", preventTouchMove, {
        capture: true,
      });
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isViewerOpen]);

  // Keyboard navigation in viewer
  useEffect(() => {
    if (!isViewerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeViewer();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isViewerOpen, closeViewer, goNext, goPrev]);

  // Reset elapsed time and progress bars whenever active story changes
  useEffect(() => {
    if (activeIndex === null) return;
    elapsedMsRef.current = 0;
    progressFillRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      bar.style.transform = idx < activeIndex ? "scaleX(1)" : "scaleX(0)";
    });
  }, [activeIndex]);

  // Story timer loop (~5s per photo), paused when tab is hidden without losing elapsed time
  useEffect(() => {
    if (activeIndex === null || isClosing || isTabHidden) return;

    let rafId = 0;
    let lastTime: number | null = null;

    const tick = (now: number) => {
      if (lastTime !== null) {
        const dt = Math.min(now - lastTime, 100);
        elapsedMsRef.current += dt;
        const progress = Math.min(elapsedMsRef.current / STORY_DURATION_MS, 1);

        const activeBar = progressFillRefs.current[activeIndex];
        if (activeBar) {
          activeBar.style.transform = `scaleX(${progress})`;
        }

        if (elapsedMsRef.current >= STORY_DURATION_MS) {
          goNext();
          return;
        }
      }
      lastTime = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, isClosing, isTabHidden, goNext]);

  const handleCardPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    carouselPointerDownRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCardClick = (
    photoIndex: number,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const start = carouselPointerDownRef.current;
    carouselPointerDownRef.current = null;
    if (start) {
      const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      if (moved > 8) return;
    }
    openViewer(photoIndex, e.currentTarget);
  };

  const handleStoryTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    storyTouchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleStoryTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = storyTouchStartRef.current;
    storyTouchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeStoryRef.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleStoryStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (didSwipeStoryRef.current) {
      didSwipeStoryRef.current = false;
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width * 0.35) {
      goPrev();
    } else {
      goNext();
    }
  };

  return (
    <>
      <section
        aria-label="Group Trip Photo Showcase"
        className="w-full bg-white pb-12 sm:pb-16 pt-2 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            ref={trackRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onScroll={handleTrackScroll}
            className="flex gap-4 sm:gap-5 overflow-x-auto pb-2 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none cursor-grab active:cursor-grabbing"
          >
            {CAROUSEL_COPIES.map((copyIndex) =>
              STORY_PHOTOS.map((photo, photoIndex) => {
                const isFirstOfFirstSet = copyIndex === 0 && photoIndex === 0;
                const isFirstOfSecondSet = copyIndex === 1 && photoIndex === 0;

                return (
                  <button
                    key={`${copyIndex}-${photo.src}`}
                    ref={
                      isFirstOfFirstSet
                        ? firstSetCardRef
                        : isFirstOfSecondSet
                          ? secondSetCardRef
                          : undefined
                    }
                    type="button"
                    onPointerDown={handleCardPointerDown}
                    onClick={(e) => handleCardClick(photoIndex, e)}
                    aria-label={`View photo ${photoIndex + 1} of ${STORY_PHOTOS.length} in full screen`}
                    className="group relative shrink-0 w-[260px] h-[195px] sm:w-[320px] sm:h-[240px] md:w-[356px] md:h-[267px] rounded-2xl overflow-hidden border border-[#E2ECEF] bg-[#F4F9FA] shadow-xs hover:shadow-lg transition-shadow duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A7C86] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 260px, (max-width: 768px) 320px, 356px"
                      draggable={false}
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </button>
                );
              })
            )}
          </div>
        </div>
      </section>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Story photo ${activeIndex + 1} of ${STORY_PHOTOS.length}`}
          data-lenis-prevent
          onTouchStart={handleStoryTouchStart}
          onTouchEnd={handleStoryTouchEnd}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeViewer();
            }
          }}
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/92 backdrop-blur-md px-2 sm:px-6 py-4 transition-opacity duration-200 motion-reduce:transition-none ${isEntered && !isClosing ? "opacity-100" : "opacity-0"
            }`}
          style={{ overscrollBehavior: "contain" }}
        >
          {/* Top Progress Indicators & Close Button */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center gap-3 px-2 pt-1 pb-3 z-20"
          >
            <div
              className="flex flex-1 items-center gap-1.5"
              aria-label="Story progress"
            >
              {STORY_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.src}
                  className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden"
                >
                  <div
                    ref={(el) => {
                      progressFillRefs.current[idx] = el;
                    }}
                    className="h-full w-full origin-left rounded-full bg-white"
                    style={{
                      transform: idx < activeIndex ? "scaleX(1)" : "scaleX(0)",
                    }}
                  />
                </div>
              ))}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeViewer();
              }}
              aria-label="Close story viewer"
              className="shrink-0 flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Main Story Frame + Navigation Arrows */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeViewer();
              }
            }}
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center min-h-0"
          >
            {/* Previous Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="flex absolute left-1.5 sm:left-3 lg:left-4 z-20 size-9 sm:size-11 items-center justify-center rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 backdrop-blur-xs transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ChevronLeft className="size-5 sm:size-6" />
            </button>

            {/* Image Display Stage */}
            <div
              onClick={handleStoryStageClick}
              className={`relative w-full max-w-4xl aspect-[4/3] max-h-[78vh] transition-transform duration-200 motion-reduce:transition-none cursor-pointer ${isEntered && !isClosing ? "scale-100" : "scale-[0.97]"
                }`}
            >
              {STORY_PHOTOS.map((photo, idx) => (
                <div
                  key={photo.src}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${idx === activeIndex
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                    }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 1024px"
                    priority={idx === activeIndex}
                    draggable={false}
                    className="object-contain select-none"
                  />
                </div>
              ))}
            </div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={
                activeIndex < STORY_PHOTOS.length - 1
                  ? "Next photo"
                  : "Finish stories"
              }
              className="flex absolute right-1.5 sm:right-3 lg:right-4 z-20 size-9 sm:size-11 items-center justify-center rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 backdrop-blur-xs transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <ChevronRight className="size-5 sm:size-6" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
