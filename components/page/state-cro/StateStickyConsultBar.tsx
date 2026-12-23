"use client";

import { Calendar, Phone } from "lucide-react";
import { useBookingPopup } from "@/components/BookingPopup";
import {
  STATE_CONSULT_JANE_URL,
  STATE_CONSULT_PHONE_DISPLAY,
  STATE_CONSULT_TEL,
} from "./constants";

export default function StateStickyConsultBar() {
  const { openBooking } = useBookingPopup();

  return (
    <div
      data-sticky-bar=""
      data-ho-state-sticky=""
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand/15 bg-brand-dark/95 text-white shadow-[0_-8px_24px_rgba(0,0,0,0.18)] backdrop-blur xl:hidden"
      role="region"
      aria-label="Call or book a free consult"
    >
      <div
        data-ho-state-sticky-inner=""
        className="mx-auto flex max-w-[1100px] items-stretch gap-2 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
      >
        <a
          href={STATE_CONSULT_TEL}
          className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-2 text-white"
        >
          <Phone size={15} className="shrink-0" strokeWidth={2.25} />
          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em]">Call</span>
            <span className="mt-0.5 whitespace-nowrap text-[12px] font-semibold tracking-normal">
              {STATE_CONSULT_PHONE_DISPLAY}
            </span>
          </span>
        </a>
        <a
          href={STATE_CONSULT_JANE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            event.preventDefault();
            openBooking(STATE_CONSULT_JANE_URL);
          }}
          className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
        >
          <Calendar size={15} className="shrink-0" strokeWidth={2.25} />
          Free Consult
        </a>
      </div>
    </div>
  );
}
