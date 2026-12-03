import Link from 'next/link';
import Star from './Star';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href='/' aria-label='Sangfroid home' className={`inline-flex items-center gap-2 ${light ? 'text-cream' : 'text-plum'}`}>
      <Star className='h-4 w-4 text-pink' />
      <span className='font-display text-2xl font-semibold lowercase tracking-[0.28em]'>sangfroid</span>
    </Link>
  );
}
