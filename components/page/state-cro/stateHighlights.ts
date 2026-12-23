import type { HoPresence, HoStatePage, SourceNote } from "@/content/states/types";

export type StateHighlight = {
  label: string;
  value: string;
  detail: string;
  href?: string;
};

export type EligibilityFact = {
  label: string;
  available: boolean;
};

function sourceText(sources: SourceNote[], matcher: (source: SourceNote) => boolean) {
  return sources.find(matcher);
}

function firstPercent(text: string, pattern: RegExp): string | null {
  const match = text.match(pattern);
  return match?.[1] ?? null;
}

/**
 * Pull CDC and Census figures already published in the state's source notes.
 * Returns only values that appear in those notes. Never invents a statistic.
 */
export function highlightsFromState(state: HoStatePage): StateHighlight[] {
  const highlights: StateHighlight[] = [];
  const obesity = sourceText(state.sources, (source) =>
    /adult obesity/i.test(source.text),
  );
  if (obesity) {
    const value = firstPercent(
      obesity.text,
      new RegExp(`${state.name} adult obesity (\\d+(?:\\.\\d+)?)%`, "i"),
    );
    if (value) {
      highlights.push({
        label: "Adult obesity",
        value: `${value}%`,
        detail: "CDC BRFSS 2024, self-reported height and weight",
        href: obesity.href,
      });
    }
  }

  const census = sourceText(state.sources, (source) =>
    /age 65 and older|ACS 2024/i.test(source.text),
  );
  if (census) {
    const value = firstPercent(
      census.text,
      new RegExp(`${state.name} (\\d+(?:\\.\\d+)?)%`),
    );
    const national = firstPercent(census.text, /United States (\d+(?:\.\d+)?)%/);
    if (value) {
      highlights.push({
        label: "Age 65 and older",
        value: `${value}%`,
        detail: national
          ? `Census ACS 2024. United States ${national}%.`
          : "Census ACS 2024 1-year estimates",
        href: census.href,
      });
    }
  }

  const brfss = sourceText(state.sources, (source) =>
    /crude prevalence/i.test(source.text),
  );
  if (brfss) {
    const prevalence = brfss.text.split(/crude prevalence:\s*/i)[1] ?? "";
    const parts = prevalence
      .split(";")
      .map((part) => part.trim().replace(/\.$/, ""))
      .filter(Boolean)
      .slice(0, 2);
    for (const part of parts) {
      const match = part.match(/^(.+?)\s+(\d+(?:\.\d+)?)%(?:\s+\(median\s+(\d+(?:\.\d+)?)%\))?/i);
      if (!match) continue;
      const metric = match[1].replace(/^./, (char) => char.toUpperCase());
      highlights.push({
        label: metric,
        value: `${match[2]}%`,
        detail: match[3]
          ? `CDC BRFSS 2024. Median for states and D.C. ${match[3]}%.`
          : "CDC BRFSS 2024 crude prevalence",
        href: brfss.href,
      });
    }
  }

  if (highlights.length < 3) {
    const lyme = sourceText(state.sources, (source) => /Lyme disease/i.test(source.text));
    if (lyme) {
      const cases = lyme.text.match(
        /(\d{1,3}(?:,\d{3})+)\s+(?:reported |confirmed or probable )?Lyme/i,
      ) ?? lyme.text.match(/Lyme disease cases in [^:]+:\s+(\d{1,3}(?:,\d{3})+)/i)
        ?? lyme.text.match(/(\d{1,3}(?:,\d{3})+)\s+reported cases/i);
      if (cases?.[1]) {
        highlights.push({
          label: "Reported Lyme disease cases",
          value: cases[1],
          detail: "From the Lyme source note already published on this guide",
          href: lyme.href,
        });
      }
    }
  }

  return highlights.slice(0, 4);
}

export function eligibilityFromPresence(
  presence: HoPresence,
  stateName: string,
): { heading: string; summary: string; facts: EligibilityFact[] } {
  if (presence === "clinic") {
    const clinic =
      stateName === "New Jersey" ? "Merchantville clinic" : "Chalfont clinic";
    return {
      heading: `${stateName} eligibility`,
      summary: `Health Optimization Programs are open to ${stateName} residents by secure video. The ${clinic} is optional for in-person chiropractic care.`,
      facts: [
        { label: "Health Optimization Programs by video", available: true },
        { label: "Personalized Clinical Care listed for this state", available: true },
        { label: `Optional in-person care at the ${clinic}`, available: true },
        { label: "Exam or adjustment over video", available: false },
      ],
    };
  }

  if (presence === "fm-telehealth") {
    return {
      heading: `${stateName} eligibility`,
      summary: `Health Optimization Programs and Personalized Clinical Care are both listed for ${stateName} residents, by secure video. There is no Your Health Now clinic in ${stateName}.`,
      facts: [
        { label: "Health Optimization Programs by video", available: true },
        { label: "Personalized Clinical Care listed for this state", available: true },
        { label: `Your Health Now clinic in ${stateName}`, available: false },
        { label: "Exam or adjustment in this state", available: false },
      ],
    };
  }

  return {
    heading: `${stateName} eligibility`,
    summary: `Health Optimization Programs are open to ${stateName} residents by secure video. There is no Your Health Now clinic in ${stateName}, and Personalized Clinical Care is not currently listed for this state.`,
    facts: [
      { label: "Health Optimization Programs by video", available: true },
      { label: "Complimentary 30-minute consult", available: true },
      { label: "Personalized Clinical Care listed for this state", available: false },
      { label: `Your Health Now clinic in ${stateName}`, available: false },
    ],
  };
}
