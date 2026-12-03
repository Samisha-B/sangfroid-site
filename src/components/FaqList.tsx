import type { Faq } from '@/lib/site';

export default function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className='divide-y divide-plum/15 border-y border-plum/15'>
      {faqs.map((f) => (
        <details key={f.q} className='group py-5'>
          <summary className='flex cursor-pointer list-none items-center justify-between gap-6 font-display text-2xl font-medium text-plum'>
            {f.q}
            <span aria-hidden='true' className='text-pink transition-transform duration-200 group-open:rotate-45'>+</span>
          </summary>
          <p className='mt-3 max-w-2xl text-ink/80'>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
