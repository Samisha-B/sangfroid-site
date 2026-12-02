import Link from "next/link";
import Logo from "./Logo";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-taupe/40 bg-porcelain/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 text-espresso" aria-label="Sangfroid home">
          <Logo />
          <span className="text-sm font-semibold tracking-[0.25em]">SANGFROID</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm hover:text-burgundy">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="bg-burgundy px-4 py-2 text-xs font-semibold uppercase tracking-widest text-porcelain transition hover:-translate-y-0.5">
          Start a project
        </Link>
      </div>
    </header>
  );
}
