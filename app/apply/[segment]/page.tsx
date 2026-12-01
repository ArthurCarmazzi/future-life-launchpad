import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ApplyForm from '@/components/ApplyForm';
import Enhancer from '@/components/Enhancer';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import { readContent } from '@/lib/content';
import { pageMeta } from '@/lib/seo';
import { SEGMENT_IDS, SEGMENTS, type SegmentId } from '@/lib/segments';

// Only the listed segments exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SEGMENT_IDS.map((segment) => ({ segment }));
}

type Props = { params: Promise<{ segment: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segment } = await params;
  const s = SEGMENTS[segment as SegmentId];
  if (!s) return {};
  return {
    ...pageMeta({
      title: `Enter the #FutureLifeFounders competition | ${s.label} | Future Life Launchpad`,
      description:
        'Win Rs 200,000 for your business. Film a 30-second pitch, post it publicly and enter the #FutureLifeFounders competition. Entries close 17 December 2026.',
      path: '/apply/',
    }),
    // Campaign landing pages are for ads only: keep them out of search results.
    robots: { index: false, follow: false },
  };
}

export default async function SegmentApplyPage({ params }: Props) {
  const { segment } = await params;
  if (!(segment in SEGMENTS)) notFound();
  return (
    <>
      <Nav solid />
      <div dangerouslySetInnerHTML={{ __html: readContent('apply') }} />
      <Footer />
      <Enhancer />
      <ApplyForm segment={segment as SegmentId} />
    </>
  );
}
