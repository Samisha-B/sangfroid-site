import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import FaqList from '@/components/FaqList';
import JsonLd from '@/components/JsonLd';
import { SERVICES, SITE, breadcrumb, faqSchema, pageMeta } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.filter((s) => s.live).map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = SERVICES.find((x) => x.slug === params.slug && x.live);
  if (!s) return {};
  return pageMeta({ title: s.name, description: s.meta, path: '/services/' + s.slug });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = SERVICES.find((x) => x.slug === params.slug && x.live);
  if (!s) notFound();
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.quick,
    url: SITE.url + '/services/' + s.slug,
    provider: { '@id': SITE.url + '/#org' },
  };
  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={faqSchema(s.faqs)} />
      <JsonLd data={breadcrumb([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: '/services/' + s.slug }])} />

      <section className='container-x pb-16 pt-36'>
        <Link href='/services' className='navlink text-sm text-mauve'>← All services</Link>
        <p className='eyebrow mt-8 text-mauve'>{s.number} / {s.status}</p>
        <h1 className='display mt-3 max-w-4xl text-6xl text-plum md:text-7xl'>{s.name}</h1>
        <p className='mt-6 max-w-2xl rounded-[14px] border-l-4 border-pink bg-blush p-5 text-lg text-ink'>{s.quick}</p>
        <Link href='/contact' className='btn mt-8'>Start a Project <span className='arrow' aria-hidden='true'>→</span></Link>
      </section>

      <section className='bg-blush py-20'>
        <div className='container-x grid gap-12 md:grid-cols-2'>
          <div>
            <h2 className='display text-4xl text-plum'>What’s included</h2>
            <ul className='mt-6 space-y-3'>
              {s.deliverables.map((d) => (<li key={d} className='flex gap-3'><span className='mt-2 h-2 w-2 shrink-0 rounded-full bg-pink' aria-hidden='true' /><span>{d}</span></li>))}
            </ul>
          </div>
          <div>
            <h2 className='display text-4xl text-plum'>{s.extrasTitle}</h2>
            <ul className='mt-6 space-y-3'>
              {s.extras.map((d) => (<li key={d} className='rounded-[14px] border border-plum/15 bg-white p-4'>{d}</li>))}
            </ul>
          </div>
        </div>
      </section>

      <section className='container-x grid gap-10 py-20 md:grid-cols-2'>
        <div>
          <h2 className='display text-4xl text-plum'>Who it’s for</h2>
          <p className='mt-4 text-ink/80'>{s.fit}</p>
          <p className='mt-4 text-sm text-mauve'>Starting point: {s.pkg}.</p>
        </div>
        <div>
          <h2 className='display text-4xl text-plum'>Scope and exclusions</h2>
          <p className='mt-4 text-ink/80'>{s.notes}</p>
        </div>
      </section>

      <section className='bg-blush py-20'>
        <div className='container-x'>
          <h2 className='display mb-8 text-4xl text-plum'>Questions about {s.name.toLowerCase()}</h2>
          <FaqList faqs={s.faqs} />
          <Link href='/contact' className='btn mt-10'>Discuss your project <span className='arrow' aria-hidden='true'>→</span></Link>
        </div>
      </section>
    </>
  );
}
