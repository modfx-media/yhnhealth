import { Check, ExternalLink, X } from "lucide-react";
import type { HoStatePage } from "@/content/states/types";
import { eligibilityFromPresence, highlightsFromState } from "./stateHighlights";

export default function StateComparisonCards({ state }: { state: HoStatePage }) {
  const eligibility = eligibilityFromPresence(state.presence, state.name);
  const highlights = highlightsFromState(state);

  return (
    <section aria-labelledby="ho-state-compare-heading" className="mt-12">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-dark">
        {state.name} glance
      </p>
      <h2
        id="ho-state-compare-heading"
        className="mt-2 font-display text-2xl font-bold text-brand md:text-3xl"
      >
        Eligibility highlights
      </h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-brand/10 bg-white p-6 shadow-soft">
          <h3 className="font-display text-xl font-bold text-brand">{eligibility.heading}</h3>
          <ul className="mt-5 space-y-3">
            {eligibility.facts.map((fact) => (
              <li key={fact.label} className="flex items-start gap-3 text-sm text-ink">
                <span
                  role="img"
                  aria-label={fact.available ? "Available" : "Not available"}
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    fact.available ? "bg-brand/10 text-brand" : "bg-stone/10 text-stone"
                  }`}
                >
                  {fact.available ? (
                    <Check size={13} strokeWidth={2.4} />
                  ) : (
                    <X size={13} strokeWidth={2.4} />
                  )}
                </span>
                <span>
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-brand/10 bg-cream-light/70 p-6 shadow-soft">
          <h3 className="font-display text-xl font-bold text-brand">
            Public data
          </h3>
          {highlights.length > 0 ? (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={`${item.label}-${item.value}`}
                  className="rounded-2xl border border-brand/10 bg-white px-4 py-4"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-brand">{item.value}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source: ${item.label}`}
                      className="mt-2 inline-flex text-[11px] font-semibold uppercase tracking-[0.16em] text-brand underline decoration-accent/50 underline-offset-4 hover:text-accent-dark"
                    >
                      <ExternalLink size={14} strokeWidth={2.2} aria-hidden="true" />
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-stone">
              See the source notes below.
            </p>
          )}
        </article>
      </div>
    </section>
  );
}
