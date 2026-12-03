import Link from 'next/link';
import HeroFilm from '@/components/HeroFilm';
import Reveal from '@/components/Reveal';
import StepInside from '@/components/StepInside';
import ProcessRail from '@/components/ProcessRail';
import FaqList from '@/components/FaqList';
import JsonLd from '@/components/JsonLd';
import { HOME_FAQS, SERVICES, faqSchema } from '@/lib/site';

const PROBLEMS = [
  { t: 'Hard to recognise', d: 'An inconsistent identity makes a good business easy to forget.' },
  { t: 'Difficult to understand or book', d: 'A site that only looks good leaves customers relying on DMs to find basic answers.' },
  { t: 'Buried in repetitive admin', d: 'Disconnected tools and manual follow-ups slow everything down.' },
];

const TRUST = ['Clear scope', 'Thoughtful decisions', 'Responsive build', 'Documented handover', 'Transparent communication'];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <section className='container-x grid items-center gap-12 pb-20 pt-32 md:grid-cols-2 md:pt-36'>
        <div>
          <p className='eyebrow text-mauve'>Creative-technology studio</p>
          <h1 className='display mt-4 text-6xl text-plum md:text-8xl'>
            Ideas that move business <span className='italic text-pink'>forward.</span>
          </h1>
          <p className='mt-6 max-w-md text-lg text-ink/80'>
            Thoughtful brands, purposeful websites and practical technology for businesses ready to grow.
          </p>
          <div className='mt-10 flex flex-wrap gap-4'>
            <Link href='/contact' className='btn'>Start a Project <span className='arrow' aria-hidden='true'>→</span></Link>
            <Link href='/work' className='btn-ghost text-plum'>Explore Our Work</Link>
          </div>
        </div>
        <HeroFilm />
      </section>

      <section className='bg-blush py-24'>
        <div className='container-x'>
          <Reveal>
            <p className='eyebrow text-mauve'>Sound familiar?</p>
            <h2 className='display mt-4 max-w-3xl text-5xl text-plum md:text-6xl'>Good businesses deserve better <span className='italic text-pink'>digital</span> experiences.</h2>
          </Reveal>
          <div className='mt-14 grid gap-10 md:grid-cols-3'>
            {PROBLEMS.map((p, i) => (
              <Reveal key={p.t} delay={i * 100}>
                <div className='border-t border-plum/20 pt-5'>
                  <h3 className='font-display text-3xl font-medium text-plum'>{p.t}</h3>
                  <p className='mt-2 text-ink/80'>{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link href='/services' className='btn mt-12'>See how we help <span className='arrow' aria-hidden='true'>→</span></Link>
        </div>
      </section>

      <section className='py-24'>
        <div className='container-x'>
          <Reveal>
            <p className='eyebrow text-mauve'>Services</p>
            <h2 className='display mt-4 text-5xl text-plum md:text-6xl'>Three ways we <span className='italic text-pink'>help.</span></h2>
          </Reveal>
          <div className='mt-14 grid gap-6 md:grid-cols-3'>
            {SERVICES.map((s, i) => {
              const inner = (
                <>
                  <p className='font-display text-6xl text-lavender'>{s.number}</p>
                  <p className='eyebrow mt-6 text-mauve'>{s.status}</p>
                  <h3 className='display mt-2 text-3xl text-plum'>{s.name}</h3>
                  <p className='mt-3 text-ink/80'>{s.short}</p>
                  {s.live && <span className='mt-6 inline-block text-sm font-semibold text-plum'>Learn more →</span>}
                </>
              );
              return (
                <Reveal key={s.slug} delay={i * 100}>
                  {s.live ? (
                    <Link href={'/services/' + s.slug} className='block h-full rounded-[18px] border border-plum/15 bg-white p-7 transition duration-200 hover:-translate-y-1 hover:border-pink'>{inner}</Link>
                  ) : (
                    <div className='h-full rounded-[18px] border border-dashed border-plum/25 bg-blush p-7'>{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <StepInside />

      <section className='py-24'>
        <div className='container-x'><ProcessRail /></div>
      </section>

      <section className='bg-blush py-24'>
        <div className='container-x'>
          <Reveal>
            <p className='eyebrow text-mauve'>Trust</p>
            <h2 className='display mt-4 max-w-3xl text-5xl text-plum md:text-6xl'>Proof comes from how we <span className='italic text-pink'>work.</span></h2>
            <p className='mt-5 max-w-xl text-ink/80'>We are an early-stage studio. The projects on this site are clearly labelled concepts, and real client work will be added only with permission.</p>
          </Reveal>
          <ul className='mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5'>
            {TRUST.map((t, i) => (
              <li key={t} className='rounded-[14px] border border-plum/15 bg-white p-5'>
                <span className='eyebrow text-pink'>{String(i + 1).padStart(2, '0')}</span>
                <p className='mt-3 font-display text-2xl text-plum'>{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className='py-24'>
        <div className='container-x grid gap-10 md:grid-cols-2'>
          <Reveal>
            <p className='eyebrow text-mauve'>The duo</p>
            <h2 className='display mt-4 text-5xl text-plum md:text-6xl'>One designs. One <span className='italic text-pink'>builds.</span></h2>
            <p className='mt-5 max-w-md text-ink/80'>Sangfroid pairs a creative designer with a techie, so what looks right also works right.</p>
            <Link href='/about' className='btn mt-8'>Meet the studio <span className='arrow' aria-hidden='true'>→</span></Link>
          </Reveal>
          <div className='grid gap-4'>
            <div className='rounded-[18px] bg-plum p-7 text-cream'>
              <p className='eyebrow text-lavender'>The designer</p>
              <p className='mt-3 text-lg'>Visual composition, typography, colour, identity systems, layouts and art direction.</p>
            </div>
            <div className='rounded-[18px] bg-midnight p-7 text-cream'>
              <p className='eyebrow text-lavender'>The techie</p>
              <p className='mt-3 text-lg'>Systems, code, integrations, automation logic, data flow and deployment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='bg-blush py-24'>
        <div className='container-x'>
          <p className='eyebrow text-mauve'>Questions</p>
          <h2 className='display mt-4 mb-10 text-5xl text-plum md:text-6xl'>Straight answers.</h2>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
