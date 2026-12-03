'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROJECTS } from '@/lib/site';

const POS = [{ x: -34, y: -20, r: -6 }, { x: 32, y: -24, r: 5 }, { x: -38, y: 18, r: 4 }, { x: 36, y: 20, r: -4 }, { x: -4, y: -34, r: 3 }];

export default function StepInside() {
  const root = useRef<HTMLElement>(null);
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const others = PROJECTS.filter((p) => p.slug !== featured.slug).slice(0, 5);

  useEffect(() => {
    let mm: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const m = gsap.matchMedia();
      mm = m;
      m.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const el = root.current as HTMLElement;
        const panels = gsap.utils.toArray<HTMLElement>(el.querySelectorAll('[data-panel]'));
        const title = el.querySelector('[data-title]');
        const feat = el.querySelector('[data-feature]');
        gsap.set(panels, { xPercent: -50, yPercent: -50, x: (i: number) => POS[i].x + 'vw', y: (i: number) => POS[i].y + 'vh', rotate: (i: number) => POS[i].r, scale: 0.55, opacity: 0.55 });
        gsap.set(feat, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0, pointerEvents: 'none' });
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: '+=220%', pin: true, scrub: 0.6 } });
        panels.forEach((p, i) => {
          tl.to(p, { x: POS[i].x * 2.6 + 'vw', y: POS[i].y * 2.6 + 'vh', scale: 1.6 + i * 0.15, opacity: 1, duration: 0.6, ease: 'power2.in' }, i * 0.04);
          tl.to(p, { opacity: 0, duration: 0.15 }, 0.6 + i * 0.02);
        });
        tl.to(title, { opacity: 0, y: -30, duration: 0.2 }, 0.72);
        tl.to(feat, { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }, 0.72);
        tl.set(feat, { pointerEvents: 'auto' }, 0.85);
        tl.to({}, { duration: 0.1 });
      });
    })();
    return () => { cancelled = true; mm?.revert(); };
  }, []);

  return (
    <section ref={root} className='dark-section relative bg-midnight text-cream' aria-label='Selected work'>
      <div className='relative hidden h-screen overflow-hidden motion-safe:md:block'>
        <div aria-hidden='true' className='absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-3xl' />
        <div data-title className='absolute inset-0 z-10 flex flex-col items-center justify-center text-center'>
          <p className='eyebrow text-lavender'>Selected work</p>
          <h2 className='display mt-4 text-7xl lg:text-8xl'>Step <span className='italic'>inside</span> the work.</h2>
          <p className='mt-4 text-sm text-lavender'>Keep scrolling</p>
        </div>
        {others.map((p) => (
          <div key={p.slug} data-panel aria-hidden='true' className={`absolute left-1/2 top-1/2 w-[240px] rounded-[18px] bg-gradient-to-br ${p.tone} p-5 shadow-2xl will-change-transform`}>
            <p className='eyebrow text-cream/80'>Concept</p>
            <p className='mt-16 font-display text-2xl italic'>{p.title}</p>
            <p className='mt-1 text-xs text-cream/80'>{p.category}</p>
          </div>
        ))}
        <Link data-feature href={'/work/' + featured.slug} className={`absolute left-1/2 top-1/2 z-20 block w-[min(80vw,640px)] rounded-[22px] bg-gradient-to-br ${featured.tone} p-8 shadow-2xl`}>
          <p className='eyebrow text-cream/80'>{featured.label}</p>
          <p className='display mt-16 text-5xl'>{featured.title}</p>
          <p className='mt-3 max-w-md text-cream/90'>{featured.context}</p>
          <span className='btn-light mt-6'>View project <span className='arrow' aria-hidden='true'>→</span></span>
        </Link>
      </div>

      <div className='container-x py-24 motion-safe:md:hidden'>
        <p className='eyebrow text-lavender'>Selected work</p>
        <h2 className='display mt-4 text-5xl md:text-6xl'>Step <span className='italic'>inside</span> the work.</h2>
        <ul className='mt-12 grid gap-5 md:grid-cols-2'>
          {[featured, ...others].map((p) => (
            <li key={p.slug}>
              <Link href={'/work/' + p.slug} className={`block rounded-[18px] bg-gradient-to-br ${p.tone} p-6 transition duration-200 hover:-translate-y-1`}>
                <p className='eyebrow text-cream/80'>{p.label}</p>
                <p className='mt-10 font-display text-3xl italic'>{p.title}</p>
                <p className='mt-2 text-sm text-cream/90'>{p.context}</p>
                <span className='mt-4 inline-block text-sm font-semibold'>View project →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
