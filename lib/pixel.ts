// Meta Pixel helpers. The pixel only loads when NEXT_PUBLIC_META_PIXEL_ID is set at build time.
export const META_PIXEL_ID = /^\d{8,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '')
  ? (process.env.NEXT_PUBLIC_META_PIXEL_ID as string)
  : '';

type Fbq = (...args: unknown[]) => void;

/** Standard event, e.g. trackPixel('Lead'). Never throws and does nothing when the pixel is not loaded. */
export function trackPixel(event: string, params?: Record<string, unknown>) {
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (fbq) fbq('track', event, params);
  } catch {
    /* tracking must never break the form */
  }
}

/** Custom event, e.g. trackPixelCustom('ContestOptIn'). */
export function trackPixelCustom(event: string, params?: Record<string, unknown>) {
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (fbq) fbq('trackCustom', event, params);
  } catch {
    /* tracking must never break the form */
  }
}
