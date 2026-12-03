'use client';
import { useEffect, useRef, useState } from 'react';
import { PROCESS } from '@/lib/site';

export default function ProcessRail() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className='grid gap-12 md:grid-cols-[5fr_7fr]'>
      <div className='md:sticky md:top-32 md:self-start'>
        <p className='eyebrow text-mauve'>How we work</p>
        <h2 className='display mt-4 text-5xl text-plum md:text-6xl'>A clear path from <span className='italic text-pink'>idea</span> to launch.</h2>
        <div className='mt-10 hidden items-stretch gap-5 md:flex'>
          <div className='w-px bg-plum/15'>
            <div className='w-px bg-pink transition-all duration-500' style={{ height: ((active + 1) / PROCESS.length) * 100 + '%' }} />
          </div>
          <div aria-live='polite'>
            <p className='font-display text-7xl text-plum'>{String(active + 1).padStart(2, '0')}</p>
            <p className='eyebrow mt-2 text-mauve'>{PROCESS[active].title}</p>
          </div>
        </div>
      </div>
      <ol className='space-y-14 md:space-y-24'>
        {PROCESS.map((s, i) => (
          <li key={s.title} data-i={i} ref={(el) => { refs.current[i] = el; }} className='border-t border-plum/15 pt-6'>
            <p className='eyebrow text-pink'>Step {String(i + 1).padStart(2, '0')}</p>
            <h3 className='display mt-2 text-4xl text-plum'>{s.title}</h3>
            <p className='mt-3 max-w-lg text-ink/80'>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
