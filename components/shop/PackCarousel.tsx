"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function PackCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // Vertical wheel moves the row sideways until it reaches an end, then the page scrolls as usual.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const max = el.scrollWidth - el.clientWidth;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && event.deltaY > 0;
      if (atStart || atEnd) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { active: true, moved: false, startX: event.clientX, startScroll: event.currentTarget.scrollLeft };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state.active) return;
    const dx = event.clientX - state.startX;
    if (!state.moved && Math.abs(dx) < 6) return;
    if (!state.moved) {
      state.moved = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {}
    }
    event.currentTarget.scrollLeft = state.startScroll - dx;
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    drag.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  // A drag that ends over a button must not also open its link.
  const onClickCapture = (event: MouseEvent) => {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  };

  const scrollBy = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
    const left = el.getBoundingClientRect().left;
    const current = el.scrollLeft;
    const stops = Array.from(el.children, (li) => li.getBoundingClientRect().left - left + current - pad);
    const target =
      direction === 1
        ? stops.find((x) => x > current + 4)
        : [...stops].reverse().find((x) => x < current - 4);
    el.scrollTo({ left: Math.max(0, target ?? (direction === 1 ? el.scrollWidth : 0)), behavior: "smooth" });
  };

  const button =
    "inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 bg-white text-brand shadow-card transition hover:border-brand hover:bg-brand hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <ul
        ref={track}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="-mx-4 flex cursor-grab snap-x snap-mandatory scroll-px-4 select-none active:cursor-grabbing md:snap-none gap-5 overflow-x-auto px-4 pb-6 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {children}
      </ul>
      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-stone-light">Browse all packs</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} disabled={!canPrev} aria-label="Previous packs" className={button}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button type="button" onClick={() => scrollBy(1)} disabled={!canNext} aria-label="Next packs" className={button}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
