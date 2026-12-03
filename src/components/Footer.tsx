import Link from 'next/link';
import Logo from './Logo';
import { NAV, SITE, hasEmail } from '@/lib/site';

export default function Footer() {
  return (
    <footer className='dark-section bg-midnight text-cream'>
      <div className='container-x py-20'>
        <p className='eyebrow text-lavender'>Start a project</p>
        <h2 className='display mt-4 max-w-3xl text-5xl md:text-7xl'>
          Have something good <span className='italic text-pink'>in mind?</span>
        </h2>
        <div className='mt-10 flex flex-wrap items-center gap-4'>
          <Link href='/contact' className='btn-light'>Tell us about your project <span className='arrow' aria-hidden='true'>→</span></Link>
          {hasEmail && <a href={`mailto:${SITE.email}`} className='btn-ghost text-cream'>{SITE.email}</a>}
        </div>
        <div className='mt-20 flex flex-col gap-8 border-t border-cream/15 pt-10 md:flex-row md:items-center md:justify-between'>
          <div>
            <Logo light />
            <p className='mt-3 text-sm text-lavender'>{SITE.tagline}</p>
          </div>
          <nav aria-label='Footer' className='flex flex-wrap gap-x-8 gap-y-3 text-sm'>
            {NAV.map((n) => (<Link key={n.href} href={n.href} className='navlink'>{n.label}</Link>))}
            <Link href='/privacy' className='navlink'>Privacy</Link>
          </nav>
        </div>
        <p className='mt-10 text-xs text-lavender'>© {new Date().getFullYear()} Sangfroid. All rights reserved.</p>
      </div>
    </footer>
  );
}
