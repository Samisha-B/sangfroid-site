import Link from 'next/link';

export default function Home() {
  return (
    <section className='container-x flex min-h-[90vh] flex-col justify-center pb-24 pt-36'>
      <p className='eyebrow text-mauve'>Creative-technology studio</p>
      <h1 className='display mt-4 max-w-4xl text-6xl text-plum md:text-8xl'>
        Ideas that move business <span className='italic text-pink'>forward.</span>
      </h1>
      <p className='mt-6 max-w-xl text-lg text-ink/80'>
        Thoughtful brands, purposeful websites and practical technology for businesses ready to grow.
      </p>
      <div className='mt-10 flex flex-wrap gap-4'>
        <Link href='/contact' className='btn'>Start a Project <span className='arrow' aria-hidden='true'>→</span></Link>
        <Link href='/work' className='btn-ghost text-plum'>Explore Our Work</Link>
      </div>
      <p className='eyebrow mt-16 text-mauve'>Full homepage arrives in batch 2</p>
    </section>
  );
}
