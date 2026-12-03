'use client';
import { useEffect, useRef, useState } from 'react';
import Star from './Star';

export default function HeroFilm() {
  const [play, setPlay] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    setPlay(!reduce && !saveData);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, [play]);

  return (
    <div className='relative aspect-[4/5] overflow-hidden rounded-[22px] bg-gradient-to-br from-plum via-midnight to-midnight md:aspect-[5/6]'>
      <div aria-hidden='true' className='absolute -right-10 -top-10 h-72 w-72 rounded-full bg-violet/40 blur-3xl' />
      <div aria-hidden='true' className='absolute -bottom-16 -left-10 h-72 w-72 rounded-full bg-pink/30 blur-3xl' />
      <Star className='absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 text-lavender/90' />
      <Star className='absolute right-10 top-12 h-8 w-8 text-pink' />
      <Star className='absolute bottom-14 left-12 h-5 w-5 text-cream/80' />
      {play && !failed && (
        <video ref={ref} className='absolute inset-0 h-full w-full object-cover' muted playsInline autoPlay preload='metadata' poster='/posters/hero.jpg' aria-hidden='true'>
          <source src='/video/sangfroid-hero.webm' type='video/webm' />
          <source src='/video/sangfroid-hero.mp4' type='video/mp4' onError={() => setFailed(true)} />
        </video>
      )}
      <p className='absolute bottom-5 left-5 right-5 text-xs text-cream/70'>Sangfroid brand film plays here once added to /public/video.</p>
    </div>
  );
}
