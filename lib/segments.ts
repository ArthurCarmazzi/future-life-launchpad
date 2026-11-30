/**
 * Ad-campaign landing pages: clones of the register form at /apply/<id>/, one per audience being tested.
 * The id is sent with every submission so the team email shows which form it came from.
 */
export const SEGMENTS = {
  broad: { label: 'Broad 21–65', note: 'Broad audience, ages 21–65. Four headlines run as four separate ads.' },
  advantage: { label: 'Advantage+ (Meta AI)', note: 'Meta AI / Advantage+ audience.' },
  offer: { label: 'Offer test: 10k per day', note: 'Offer test: the "10k per day" message against the broad audience.' },
} as const;

export type SegmentId = keyof typeof SEGMENTS;
export const SEGMENT_IDS = Object.keys(SEGMENTS) as SegmentId[];

/** A short, safe ad tag (e.g. utm_content=headline-2); anything else becomes ''. */
export function cleanAdTag(v: unknown): string {
  return typeof v === 'string' && /^[\w.+-]{1,60}$/.test(v.trim()) ? v.trim() : '';
}
