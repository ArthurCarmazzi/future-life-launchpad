'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackPage } from '@/lib/pixel';

/** Track only the pixel configured for the current route, including client navigation. */
export default function MetaPixel() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname) trackPage(pathname);
  }, [pathname]);
  return null;
}
