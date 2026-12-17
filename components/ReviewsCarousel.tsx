"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { Review } from "@/lib/google-reviews";

export function GoogleG({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export function Stars({ n, className = "size-4" }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${className} ${i < Math.round(n) ? "fill-[#fbbc04]" : "fill-ink/10"}`} aria-hidden="true">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
        </svg>
      ))}
    </span>
  );
}

const avatarGrads = ["from-magenta to-[#b42fd0]", "from-orange to-sun", "from-violet to-indigo", "from-sky to-violet"];

function ReviewCard({ r, index, google }: { r: Review; index: number; google: boolean }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 220;

  return (
    <article className="group relative flex h-full flex-col border border-ink/8 bg-white p-8 shadow-[0_8px_24px_-12px_rgba(27,20,100,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-20px_rgba(91,79,208,0.35)]">
      <span className="bg-brand absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex items-center justify-between">
        <Stars n={r.rating} />
        {google ? (
          <GoogleG className="size-5 shrink-0" />
        ) : (
          <Icon name="quote" className="size-7 shrink-0 text-magenta/20" />
        )}
      </div>

      <div className="mt-5 flex-1">
        <p className={`text-[15px] leading-relaxed text-ink/85 ${long && !open ? "line-clamp-5" : ""}`}>{r.text}</p>
        {long && (
          <button type="button" onClick={() => setOpen((v) => !v)} className="mt-2 text-sm font-semibold text-magenta hover:underline">
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      <div className="mt-7 flex items-center gap-3 border-t border-ink/8 pt-5">
        {r.photo ? (
          <Image src={r.photo} alt="" width={44} height={44} className="size-11 shrink-0 object-cover" />
        ) : (
          <span
            className={`grid size-11 shrink-0 place-items-center bg-gradient-to-br ${avatarGrads[index % avatarGrads.length]} font-display font-bold text-white`}
          >
            {r.author.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          {r.authorUrl ? (
            <a href={r.authorUrl} target="_blank" rel="noopener noreferrer" className="block truncate font-semibold text-ink hover:text-magenta">
              {r.author}
            </a>
          ) : (
            <p className="truncate font-semibold text-ink">{r.author}</p>
          )}
          {r.when && <p className="text-xs text-body/80">{r.when}</p>}
        </div>
      </div>
    </article>
  );
}

/**
 * Review slider: moves one card at a time, autoplays (pauses on hover, focus or touch, and never runs for
 * reduced-motion users), loops back to the start, and can be swiped on touch or dragged with a mouse.
 */
export function ReviewsCarousel({ reviews, google }: { reviews: Review[]; google: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stops, setStops] = useState(1);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const step = useCallback(() => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth : 1;
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const w = step();
    const visible = Math.max(1, Math.round(el.clientWidth / w));
    const total = Math.max(1, reviews.length - visible + 1);
    setStops(total);
    setIndex(Math.min(total - 1, Math.round(el.scrollLeft / w)));
  }, [reviews.length, step]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const target = ((i % stops) + stops) % stops;
      el.scrollTo({ left: target * step(), behavior: "smooth" });
    },
    [stops, step],
  );

  // Autoplay
  useEffect(() => {
    if (paused || stops < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => goTo(index + 1), 5000);
    return () => window.clearInterval(t);
  }, [paused, stops, index, goTo]);

  // Mouse drag (touch devices already swipe natively)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    track.current.style.scrollSnapType = "none";
    track.current.style.scrollBehavior = "auto";
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const el = track.current;
    if (!drag.current || !el) return;
    drag.current = null;
    el.style.scrollSnapType = "";
    el.style.scrollBehavior = "";
    goTo(Math.round(el.scrollLeft / step()));
  };

  const arrow =
    "grid size-11 place-items-center border border-ink/10 bg-white text-ink transition hover:border-magenta hover:bg-magenta hover:text-white";

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        endDrag();
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
    >
      <div
        ref={track}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onClickCapture={(e) => {
          if (drag.current?.moved) e.preventDefault();
        }}
        className="-mx-3 flex cursor-grab snap-x snap-mandatory overflow-x-auto scroll-smooth pb-2 select-none active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, i) => (
          <div
            key={`${r.author}-${i}`}
            className="w-[88%] shrink-0 snap-start px-3 py-2 sm:w-1/2 lg:w-1/3"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
          >
            <ReviewCard r={r} index={i} google={r.google ?? google} />
          </div>
        ))}
      </div>

      {stops > 1 && (
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-ink tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-body/50"> / {String(stops).padStart(2, "0")}</span>
            </span>
            <div className="hidden gap-2 sm:flex">
              {Array.from({ length: stops }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to review ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 transition-all duration-500 ${i === index ? "bg-brand w-8" : "w-4 bg-ink/15 hover:bg-ink/30"}`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous review" className={arrow}>
              <Icon name="arrow" className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} aria-label="Next review" className={arrow}>
              <Icon name="arrow" className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
