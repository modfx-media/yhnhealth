import { CalendarCheck, ClipboardList, Video } from "lucide-react";

const STEPS = [
  {
    icon: CalendarCheck,
    step: "01",
    title: "Free consult",
  },
  {
    icon: Video,
    step: "02",
    title: "90-minute video visit",
  },
  {
    icon: ClipboardList,
    step: "03",
    title: "Structured pathway",
  },
] as const;

export default function StateVisitSteps() {
  return (
    <section aria-label="How it works" className="mt-2">
      <ol className="grid gap-4 md:grid-cols-3">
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
                <span
                  aria-hidden="true"
                  className="font-display text-2xl font-bold text-accent/80 before:content-[attr(data-step)]"
                  data-step={item.step}
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-brand">{item.title}</h3>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
