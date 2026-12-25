'use client';

import { useEffect, useRef } from 'react';
import { markup, scripts } from '@/lib/site-content';

/**
 * Renders the app markup and boots its client logic in order.
 * The interactive behaviour lives in lib/site-content.ts so the
 * visual design and features stay identical to the original site.
 */
export default function AppShell() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || root.dataset.booted) return;
    root.dataset.booted = '1';
    root.innerHTML = markup;
    let cancelled = false;
    (async () => {
      for (const script of scripts) {
        if (cancelled) return;
        await new Promise<void>((resolve) => {
          const el = document.createElement('script');
          if ('src' in script && script.src) {
            el.src = script.src;
            el.onload = () => resolve();
            el.onerror = () => resolve();
          } else if ('code' in script && script.code) {
            el.textContent = script.code;
          }
          document.body.appendChild(el);
          if (!('src' in script && script.src)) resolve();
        });
      }
    })().then(() => {
      if (markup.includes('__bundler')) document.dispatchEvent(new Event('DOMContentLoaded'));
    });
    return () => { cancelled = true; };
  }, []);

  return <div ref={ref} className="min-h-screen" suppressHydrationWarning />;
}
