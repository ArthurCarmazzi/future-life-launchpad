import type { SegmentId } from './segments';

const validId = (id?: string) => /^\d{8,20}$/.test(id ?? '') ? id! : '';
export const META_PIXEL_ID = validId(process.env.NEXT_PUBLIC_META_PIXEL_ID);
const CAMPAIGN_PIXELS: Record<SegmentId, string> = {
  broad: validId(process.env.NEXT_PUBLIC_META_PIXEL_BROAD_ID),
  advantage: validId(process.env.NEXT_PUBLIC_META_PIXEL_ADVANTAGE_ID),
  offer: validId(process.env.NEXT_PUBLIC_META_PIXEL_OFFER_ID),
};

export function pixelForPath(path: string): string {
  const match = /^\/apply\/(broad|advantage|offer)\/?$/.exec(path);
  return match ? CAMPAIGN_PIXELS[match[1] as SegmentId] : META_PIXEL_ID;
}

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: Fbq;
  loaded?: boolean;
  version?: string;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq; lpPixelIds?: Set<string>; lpPixelPage?: string };

function initialize(id: string): Fbq | undefined {
  if (!id || typeof window === 'undefined') return;
  const w = window as PixelWindow;
  if (!w.fbq) {
    const q: Fbq = (...args) => {
      if (q.callMethod) q.callMethod.apply(q, args);
      else q.queue?.push(args);
    };
    q.queue = [];
    q.push = q;
    q.loaded = true;
    q.version = '2.0';
    w.fbq = q;
    w._fbq = q;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }
  w.lpPixelIds ??= new Set();
  if (!w.lpPixelIds.has(id)) {
    w.fbq('init', id);
    w.lpPixelIds.add(id);
  }
  return w.fbq;
}

export function trackPage(path: string) {
  try {
    const w = window as PixelWindow;
    const normalized = path.replace(/\/$/, '') || '/';
    if (w.lpPixelPage === normalized) return;
    w.lpPixelPage = normalized;
    const id = pixelForPath(path);
    const fbq = initialize(id);
    if (!fbq) return;
    fbq('trackSingle', id, 'PageView');
    if (/^\/apply(?:\/|$)/.test(path)) fbq('trackSingle', id, 'ViewContent', { content_name: 'Launchpad registration' });
  } catch { /* tracking must never break navigation */ }
}

function track(event: string, params: Record<string, unknown> | undefined, custom: boolean, path?: string) {
  try {
    const route = path ?? window.location.pathname;
    const id = pixelForPath(route);
    const fbq = initialize(id);
    if (fbq) fbq(custom ? 'trackSingleCustom' : 'trackSingle', id, event, params ?? {});
  } catch { /* tracking must never break the form */ }
}

export function trackPixel(event: string, params?: Record<string, unknown>, path?: string) {
  track(event, params, false, path);
}
export function trackPixelCustom(event: string, params?: Record<string, unknown>, path?: string) {
  track(event, params, true, path);
}
