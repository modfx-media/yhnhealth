import Link from "next/link";
import { BadgeCheck, ShieldCheck, Stethoscope, Video } from "lucide-react";

const CREDENTIALS = [
  {
    icon: Stethoscope,
    label: "Dr. Lillee Chianese",
    detail: "DC, ART, CPSC, NRCME",
  },
  {
    icon: BadgeCheck,
    label: "Doctor of Chiropractic",
    detail: "Sherman College, summa cum laude",
  },
  {
    icon: Video,
    label: "Secure video visits",
    detail: "Telehealth from home",
  },
  {
    icon: ShieldCheck,
    label: "Scope confirmed first",
    detail: "Licensing checked before visit one",
  },
] as const;

export default function StateTrustStrip() {
  return (
    <section
      aria-label="Clinician credentials and telehealth care"
      className="border-y border-brand/10 bg-white"
    >
      <div className="mx-auto flex max-w-[1100px] flex-col gap-5 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-7">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-dark">
            Who leads the visit
          </p>
          <p className="mt-1 font-display text-lg font-bold text-brand md:text-xl">
            Dr. Lillee Chianese, DC, ART, CPSC, NRCME
          </p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-stone">
            Health Optimization visits are with a chiropractic physician, not an MD.
            Training is listed on{" "}
            <Link
              href="/meet-the-doctor"
              className="font-semibold text-brand underline decoration-accent/50 underline-offset-4 hover:text-accent-dark"
            >
              Meet the Doctor
            </Link>
            .
          </p>
        </div>

        <ul className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-[34rem]">
          {CREDENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="rounded-2xl border border-brand/10 bg-cream-light/70 px-3 py-3"
              >
                <Icon size={16} className="text-accent" strokeWidth={2.1} />
                <p className="mt-2 text-[12px] font-semibold leading-snug text-brand">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-stone">{item.detail}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
