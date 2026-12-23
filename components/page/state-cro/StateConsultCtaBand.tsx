"use client";

import { Calendar, Phone } from "lucide-react";
import { useBookingPopup } from "@/components/BookingPopup";
import {
  STATE_CONSULT_JANE_URL,
  STATE_CONSULT_PHONE_DISPLAY,
  STATE_CONSULT_TEL,
} from "./constants";

export default function StateConsultCtaBand({ stateName }: { stateName: string }) {
  const { openBooking } = useBookingPopup();

  return (
    <aside
      aria-label={`Free consult for ${stateName} residents`}
      className="my-12 overflow-hidden rounded-3xl border border-brand/10 bg-brand text-white shadow-card"
    >
      <div className="flex flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="min-w-0 max-w-xl">
          <h2 className="font-display text-2xl font-bold leading-tight md:text-3xl">
            Free consult for {stateName} residents
          </h2>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[16rem]">
          <a
            href={STATE_CONSULT_JANE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              event.preventDefault();
              openBooking(STATE_CONSULT_JANE_URL);
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-accent-dark"
          >
            <Calendar size={14} strokeWidth={2.25} />
            Free Consult Call
          </a>
          <a
            href={STATE_CONSULT_TEL}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/90 transition-colors hover:border-accent hover:text-accent"
          >
            <Phone size={14} strokeWidth={2.25} />
            Call {STATE_CONSULT_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </aside>
  );
}
