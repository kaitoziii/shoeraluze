export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (gaId) {
    const dataLayer = (window as Window & { dataLayer?: unknown[] }).dataLayer ?? [];
    dataLayer.push({ event, ...params });
    (window as Window & { dataLayer?: unknown[] }).dataLayer = dataLayer;
  }
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (plausibleDomain) {
    const plausible = (
      window as Window & {
        plausible?: (name: string, options?: { props?: Record<string, unknown> }) => void;
      }
    ).plausible;
    plausible?.(event, { props: params });
  }
}
