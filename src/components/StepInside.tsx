'use client';
import Link from 'next/link';
import { useEffect, useRef, ReactNode } from 'react';
import { PROJECTS } from '@/lib/site';

function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const canTilt = () => window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  const move = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !canTilt()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = 'transform 0.15s ease-out';
    el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
  };
  const leave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.6s ease-out';
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={className}>
      {children}
    </div>
  );
}

export default function StepInside() {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mm: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const m = gsap.matchMedia();
      mm = m;
      m.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const el = track.current;
        if (!el) return;
        const dist = () => Math.max(0, el.scrollWidth - window.innerWidth);
        gsap.to(el, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: sec.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
        });
      });
    })();
    return () => { cancelled = true; mm?.revert(); };
  }, []);

  return (
    <section id='selected-work' ref={sec} aria-labelledby='step-inside' className='dark-section overflow-hidden bg-[#200C2B] py-24 text-cream md:flex md:h-screen md:flex-col md:justify-center md:py-0'>
      <div className='px-6 md:px-16'>
        <p className='text-xs uppercase tracking-[0.28em] text-[#8E7B92]'>Selected work</p>
        <h2 id='step-inside' className='mt-4 font-sans text-5xl font-light leading-[0.95] tracking-tight text-[#EDE6EA] md:text-8xl'>
          Step <span className='font-display font-normal italic'>inside</span> the work.
        </h2>
        <p className='mt-4 max-w-xl text-sm text-lavender'>Self-initiated concept projects, not client work. Real case studies will be added as they ship.</p>
      </div>

      <div ref={track} className='mt-10 flex snap-x gap-8 overflow-x-auto px-6 pb-6 md:w-max md:overflow-visible md:px-16'>
        {PROJECTS.map((p) => (
          <Link key={p.slug} href={'/work/' + p.slug} className='group block w-[80vw] shrink-0 snap-center md:w-[30vw]'>
            <Tilt>
              <div className='overflow-hidden rounded-2xl border border-cream/15 bg-cream/5'>
                <div className='flex items-center gap-1.5 border-b border-cream/10 px-4 py-3'>
                  <span className='h-2.5 w-2.5 rounded-full bg-cream/30' />
                  <span className='h-2.5 w-2.5 rounded-full bg-cream/30' />
                  <span className='h-2.5 w-2.5 rounded-full bg-cream/30' />
                  <span className='ml-3 rounded-full bg-cream/10 px-3 py-0.5 text-[10px] uppercase tracking-widest'>{p.label}</span>
                </div>
                <div className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${p.tone}`}>
                  <div className='absolute inset-0 flex items-end p-6 font-display text-4xl italic leading-none text-cream transition-transform duration-700 group-hover:scale-105 md:text-5xl'>{p.category}</div>
                </div>
              </div>
              <h3 className='mt-4 font-display text-3xl italic'>{p.title}</h3>
              <p className='mt-1 text-xs uppercase tracking-widest text-lavender'>{p.category}</p>
              <p className='mt-2 max-w-sm text-sm text-cream/80'>{p.context}</p>
              <span className='mt-3 inline-block text-sm font-semibold text-pink transition-transform duration-200 group-hover:translate-x-1'>View project →</span>
            </Tilt>
          </Link>
        ))}
      </div>
    </section>
  );
}
