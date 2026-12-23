import { CalendarCheck, ClipboardList, Video } from "lucide-react";

const STEPS = [
  {
    icon: CalendarCheck,
    step: "01",
    title: "Free consult",
    copy: "A complimentary 30-minute fit check with Dr. Lillee. It is not a diagnosis and not a treatment visit.",
  },
  {
    icon: Video,
    step: "02",
    title: "90-minute video visit",
    copy: "If you continue, the first program visit covers history and goals, then you choose a 6-month or 12-month pathway.",
  },
  {
    icon: ClipboardList,
    step: "03",
    title: "Structured pathway",
    copy: "Follow-up stays on the chosen pathway. Professional supplements, when recommended, are purchased separately.",
  },
] as const;

export default function StateVisitSteps() {
  return (
    <section aria-labelledby="ho-visit-steps-heading" className="mt-2">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-dark">
        Three steps
      </p>
      <h2
        id="ho-visit-steps-heading"
        className="mt-2 font-display text-2xl font-bold text-brand md:text-3xl"
      >
        How your telehealth visit works
      </h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.step}
              className="relative rounded-3xl border border-brand/10 bg-cream-light/60 p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                  <Icon size={16} strokeWidth={2.1} />
                </span>
                <span className="font-display text-2xl font-bold text-accent/80">{item.step}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brand">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">{item.copy}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
