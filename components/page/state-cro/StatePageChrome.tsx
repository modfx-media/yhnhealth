/**
 * Scoped to Health Optimization state pages. Adds mobile clearance for the
 * sticky consult bar and hides the sitewide booking banner on this template
 * so the two fixed bars never stack.
 */
export default function StatePageChrome() {
  return (
    <style>{`
      @media (max-width: 1279px) {
        body:has([data-ho-state-page]) {
          padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
        }
        body:has([data-ho-state-page]) [data-sticky-bar]:not([data-ho-state-sticky]) {
          display: none !important;
        }
      }
    `}</style>
  );
}
