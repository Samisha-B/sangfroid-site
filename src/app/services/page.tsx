import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { SERVICES, breadcrumb, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Services: brand identity, websites and automation',
  description: 'Brand identity, website design and development, and (in development) business automation from the Sangfroid studio.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <section className='container-x pb-12 pt-36'>
        <p className='eyebrow text-mauve'>Services</p>
        <h1 className='display mt-4 max-w-4xl text-6xl text-plum md:text-7xl'>Brands, websites and <span className='italic text-pink'>practical</span> technology.</h1>
        <p className='mt-6 max-w-xl text-lg text-ink/80'>Sangfroid offers brand identity and website design and development today. Automation is in development.</p>
      </section>
      <section className='container-x pb-24'>
        <div className='divide-y divide-plum/15 border-y border-plum/15'>
          {SERVICES.map((s) => (
            <article key={s.slug} className='grid gap-6 py-10 md:grid-cols-[1fr_3fr_auto] md:items-start'>
              <p className='font-display text-6xl text-lavender'>{s.number}</p>
              <div>
                <p className='eyebrow text-mauve'>{s.status}</p>
                <h2 className='display mt-2 text-4xl text-plum'>{s.name}</h2>
                <p className='mt-3 max-w-xl text-ink/80'>{s.short}</p>
                <ul className='mt-4 flex flex-wrap gap-2'>
                  {s.deliverables.slice(0, 4).map((d) => (<li key={d} className='rounded-full border border-plum/20 px-3 py-1 text-xs text-plum'>{d}</li>))}
                </ul>
              </div>
              {s.live ? <Link href={'/services/' + s.slug} className='btn'>Explore <span className='arrow' aria-hidden='true'>→</span></Link> : <span className='eyebrow text-mauve'>Coming soon</span>}
            </article>
          ))}
        </div>
        <p className='mt-10 max-w-2xl text-sm text-mauve'>Starting points: Brand Launch, Website Launch and Complete Digital Presence (brand plus a scoped website). Scope and cost depend on your project, so prices are not listed.</p>
      </section>
    </>
  );
}
