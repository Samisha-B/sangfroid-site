'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { PROJECTS } from '@/lib/site';

type Panel = { name: string; bg: string; fg: string; w: number; h: number; x: number; y: number; r: number; blur: number; z: number; ns: number };

const PANELS: Panel[] = [
  { name: 'Studio Form', bg: '#A98AA0', fg: '#2A0F3A', w: 14.9, h: 18.9, x: -29, y: 15.6, r: -1, blur: 1.5, z: 1, ns: 1.6 },
  { name: 'Harbor Table', bg: '#2B1235', fg: '#8E7B92', w: 10, h: 12.5, x: -13.6, y: 0, r: 1, blur: 4, z: 1, ns: 0.8 },
  { name: 'Sugar Stack', bg: '#5E4659', fg: '#B9A6B4', w: 6.3, h: 7.4, x: 9.7, y: 7.6, r: 0, blur: 5, z: 1, ns: 0.5 },
  { name: 'Nailroom Booking', bg: '#BFB1D8', fg: '#2A0F3A', w: 11.6, h: 8.4, x: 21.4, y: 7.2, r: -1, blur: 1.5, z: 2, ns: 1.2 },
  { name: 'Atelier Bloom', bg: '#ECE7EF', fg: '#2A0F3A', w: 25, h: 27.5, x: 36.9, y: -16.6, r: 1, blur: 3, z: 2, ns: 2 },
  { name: 'Studio Form', bg: '#EDE8F0', fg: '#2A0F3A', w: 7.1, h: 9.6, x: 11.2, y: -5.8, r: 0, blur: 2, z: 30, ns: 0.6 },
];

export default function StepInside() {
  const root = useRef<HTMLElement>(null);
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const list = [featured, ...PROJECTS.filter((p) => p.slug !== featured.slug)];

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
        const hints = el.querySelectorAll('[data-hint]');
        const feat = el.querySelector('[data-feature]');
        gsap.set(panels, { xPercent: -50, yPercent: -50, x: (i: number) => PANELS[i].x + 'vw', y: (i: number) => PANELS[i].y + 'vh', rotate: (i: number) => PANELS[i].r, filter: (i: number) => 'blur(' + PANELS[i].blur + 'px)' });
        gsap.set(feat, { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0, pointerEvents: 'none' });
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: '+=220%', pin: true, scrub: 0.6 } });
        panels.forEach((p, i) => {
          const d = PANELS[i];
          tl.to(p, { x: d.x * 2.4 + 'vw', y: d.y * 2.4 + 'vh', scale: 2.2, filter: 'blur(0px)', duration: 0.65, ease: 'power2.in' }, i * 0.03);
          tl.to(p, { opacity: 0, duration: 0.12 }, 0.62 + i * 0.015);
        });
        tl.to(hints, { opacity: 0, duration: 0.1 }, 0.1);
        tl.to(title, { opacity: 0, y: -30, duration: 0.2 }, 0.72);
        tl.to(feat, { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }, 0.72);
        tl.set(feat, { pointerEvents: 'auto' }, 0.85);
        tl.to({}, { duration: 0.1 });
      });
    })();
    return () => { cancelled = true; mm?.revert(); };
  }, []);

  return (
    <section ref={root} className='dark-section relative bg-[#200C2B] text-cream' aria-label='Selected work'>
      <div className='relative hidden h-screen overflow-hidden motion-safe:md:block'>
        {PANELS.map((p, i) => (
          <div key={i} data-panel aria-hidden='true' className='absolute left-1/2 top-1/2 will-change-transform' style={{ width: p.w + 'vw', height: p.h + 'vw', background: p.bg, color: p.fg, zIndex: p.z, padding: p.w * 0.07 + 'vw' }}>
            <p className='uppercase' style={{ fontSize: Math.max(p.ns * 0.35, 0.45) + 'vw', letterSpacing: '0.18em', opacity: 0.8 }}>Concept</p>
            <p className='absolute font-display italic' style={{ fontSize: p.ns + 'vw', left: p.w * 0.07 + 'vw', bottom: p.w * 0.06 + 'vw' }}>{p.name}</p>
          </div>
        ))}

        <div data-title className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center'>
          <p data-hint className='text-xs uppercase tracking-[0.28em] text-[#8E7B92]'>Selected work</p>
          <h2 className='mt-6 max-w-[11ch] font-sans text-7xl font-light leading-[0.95] tracking-tight text-[#EDE6EA] lg:text-[8.5rem]'>
            Step <span className='font-display font-normal italic'>inside</span> the work.
          </h2>
          <p data-hint className='mt-8 text-xs uppercase tracking-[0.28em] text-[#8E7B92]'>Keep scrolling</p>
        </div>

        <Link data-feature href={'/work/' + featured.slug} className={`absolute left-1/2 top-1/2 z-40 block w-[min(80vw,640px)] bg-gradient-to-br ${featured.tone} p-8 shadow-2xl`}>
          <p className='text-xs uppercase tracking-[0.18em] text-cream/80'>{featured.label}</p>
          <p className='mt-16 font-display text-5xl italic'>{featured.title}</p>
          <p className='mt-3 max-w-md text-cream/90'>{featured.context}</p>
          <span className='btn-light mt-6'>View project <span className='arrow' aria-hidden='true'>→</span></span>
        </Link>
      </div>

      <div className='container-x py-24 motion-safe:md:hidden'>
        <p className='text-xs uppercase tracking-[0.28em] text-[#8E7B92]'>Selected work</p>
        <h2 className='mt-4 font-sans text-5xl font-light leading-[0.95] tracking-tight text-[#EDE6EA]'>Step <span className='font-display font-normal italic'>inside</span> the work.</h2>
        <ul className='mt-12 grid gap-5 md:grid-cols-2'>
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={'/work/' + p.slug} className={`block bg-gradient-to-br ${p.tone} p-6 transition duration-200 hover:-translate-y-1`}>
                <p className='text-xs uppercase tracking-[0.18em] text-cream/80'>{p.label}</p>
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
