import Link from "next/link";

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <footer className="dark-section bg-espresso text-porcelain">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold tracking-[0.25em]">SANGFROID</p>
          <p className="mt-3 font-serif text-xl italic">Future, with composure.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link href="/work">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="text-sm">
          {email ? <a href={`mailto:${email}`} className="underline">{email}</a> : <span className="text-taupe">Email coming soon</span>}
        </div>
      </div>
      <p className="eyebrow border-t border-taupe/30 py-6 text-center text-taupe">© Sangfroid</p>
    </footer>
  );
}
