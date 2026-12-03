'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { NAV } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLElement>('a') ?? []);
    const items = [btnRef.current as HTMLElement, ...links];
    links[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? 'border-b border-plum/10 bg-cream/85 backdrop-blur-md' : 'bg-transparent'}`}>
      <div className='container-x flex h-20 items-center justify-between'>
        <Logo />
        <nav aria-label='Primary' className='hidden items-center gap-8 md:flex'>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined} className='navlink text-sm font-medium text-plum'>
              {n.label}
            </Link>
          ))}
          <Link href='/contact' className='btn'>Start a Project <span className='arrow' aria-hidden='true'>→</span></Link>
        </nav>
        <button ref={btnRef} type='button' className='rounded-full border border-plum/30 px-4 py-2 text-sm font-semibold text-plum md:hidden' aria-expanded={open} aria-controls='mobile-menu' onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <div id='mobile-menu' ref={panelRef} role='dialog' aria-modal='true' aria-label='Menu' className='fixed inset-0 top-20 z-40 flex h-[calc(100vh-5rem)] flex-col gap-2 bg-cream px-6 py-8 md:hidden'>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? 'page' : undefined} className='display border-b border-plum/10 py-4 text-4xl text-plum aria-[current=page]:text-pink'>
              {n.label}
            </Link>
          ))}
          <Link href='/contact' className='btn mt-8 self-start'>Start a Project <span className='arrow' aria-hidden='true'>→</span></Link>
        </div>
      )}
    </header>
  );
}
