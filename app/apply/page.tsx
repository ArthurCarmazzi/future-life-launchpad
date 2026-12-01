import type { Metadata } from 'next';
import ApplyForm from '@/components/ApplyForm';
import Enhancer from '@/components/Enhancer';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import { readContent } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Enter the #FutureLifeFounders competition | Future Life Launchpad',
  description:
    'Win Rs 200,000 for your business. Film a 30-second pitch, post it publicly and enter the #FutureLifeFounders competition. Entries close 17 December 2026.',
  path: '/apply/',
});

export default function ApplyPage() {
  return (
    <>
      <Nav solid />
      <div dangerouslySetInnerHTML={{ __html: readContent('apply') }} />
      <Footer />
      <Enhancer />
      <ApplyForm />
    </>
  );
}
