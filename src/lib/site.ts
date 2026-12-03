import type { Metadata } from 'next';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const SITE = {
  name: 'Sangfroid',
  tagline: 'You Grow. We Handle.',
  url: rawUrl.replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  description:
    'Sangfroid is a creative-technology studio helping businesses build a stronger digital presence through thoughtful brand identity, purposeful websites and practical technology.',
};

export const hasEmail = !!SITE.email && !SITE.email.includes('example.com');

export const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type Faq = { q: string; a: string };

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, type: 'website', locale: 'en' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
});

export const PROCESS = [
  { title: 'Discover', text: 'We learn about your business, your customers and what is not working today, so every later decision has a reason.' },
  { title: 'Define', text: 'We agree the scope, structure and priorities: what gets built, in what order, and what you need to provide.' },
  { title: 'Design', text: 'Identity and layouts take shape. You review, we refine, and nothing is built until the direction feels right.' },
  { title: 'Build', text: 'Responsive development, agreed functionality and integrations, tested on real screens and slower connections.' },
  { title: 'Launch', text: 'We deploy, check everything end to end, and hand over files, access and documentation so you stay in control.' },
];

export const SERVICES = [
  {
    slug: 'brand-identity',
    number: '01',
    name: 'Brand Identity',
    status: 'Available',
    live: true,
    short: 'A recognisable, consistent and credible brand presence.',
    meta: 'Logo and variations, colour palette, typography, usage guidance and three pinned Instagram posts, delivered as ready-to-use files.',
    quick: 'Brand identity from Sangfroid is a logo with approved variations, a colour palette, typography, basic usage guidance, three designed Instagram posts to pin to your profile, and exported files handed over ready to use.',
    deliverables: ['Logo design and approved logo variations', 'Brand colour palette and typography selection', 'Basic brand usage guidance', 'Three designed Instagram posts, made to be pinned as an introductory profile set', 'Exported files and handover of the agreed brand assets'],
    extrasTitle: 'The three pinned posts',
    extras: ['Post 1: who the business is', 'Post 2: what it offers', 'Post 3: proof, work, or a clear reason to enquire'],
    fit: 'For a business that needs a cohesive identity: a new business finding its look, or an established one whose brand feels inconsistent across touchpoints.',
    notes: 'Scope is agreed per project. Items such as copywriting, photography, printing and ongoing support are included only if agreed in writing.',
    pkg: 'Brand Launch',
    faqs: [
      { q: 'What is included in a Sangfroid brand identity?', a: 'A logo with approved variations, a colour palette, typography, basic brand usage guidance, three designed Instagram posts for your profile, and exported files for everything agreed.' },
      { q: 'What is the difference between a logo and a brand identity?', a: 'A logo is one mark. A brand identity is the wider system around it: colours, typography, usage rules and how it appears on channels like Instagram, so the business looks consistent everywhere.' },
    ] as Faq[],
  },
  {
    slug: 'website-design-development',
    number: '02',
    name: 'Website Design & Development',
    status: 'Available',
    live: true,
    short: 'A central online presence where customers understand your offer and take action.',
    meta: 'Custom responsive websites with discovery, structure, agreed functionality, basic technical SEO, testing, deployment and handover.',
    quick: 'Website design and development from Sangfroid covers discovery, site structure, content guidance, custom responsive design and build, agreed functionality such as forms, booking or catalogues, basic technical SEO, testing, deployment and handover.',
    deliverables: ['Discovery and requirements gathering', 'Website structure, page planning and content guidance', 'Custom design and responsive development', 'Functionality such as contact forms, booking, catalogues or e-commerce, depending on scope', 'Integrations such as email notifications, analytics or payment providers where agreed', 'Basic technical SEO setup, testing, deployment and handover'],
    extrasTitle: 'Common website types',
    extras: ['Service-business sites with enquiry or booking flows', 'Product catalogues and e-commerce', 'Portfolio and studio sites'],
    fit: 'For a business that needs a professional website that explains what it does and makes the next step obvious, rather than relying on DMs and social media alone.',
    notes: 'Functionality depends on project scope. Domain renewals, hosting subscriptions, paid plugins, copywriting and photography are separate unless agreed.',
    pkg: 'Website Launch, or Complete Digital Presence with Brand Launch',
    faqs: [
      { q: 'What does a Sangfroid website project include?', a: 'Discovery, site structure, content guidance, custom responsive design and development, agreed functionality, basic technical SEO, testing, deployment and a documented handover.' },
      { q: 'How much does a website cost?', a: 'We do not publish fixed prices because cost depends on the number of pages, content readiness, integrations and third-party fees. Tell us about your project and we will respond with a relevant next step.' },
    ] as Faq[],
  },
  {
    slug: 'ai-automation',
    number: '03',
    name: 'AI & Business Automation',
    status: 'In development',
    live: false,
    short: 'Practical workflows that reduce repetitive admin. Discovery-led, not yet a ready-to-buy service.',
    meta: '',
    quick: '',
    deliverables: ['Enquiry routing and lead capture', 'Appointment reminders', 'Scoped support assistants', 'Integrations between business tools'],
    extrasTitle: '',
    extras: [] as string[],
    fit: '',
    notes: '',
    pkg: '',
    faqs: [] as Faq[],
  },
];

export const PROJECTS = [
  { slug: 'flowdesk', title: 'Flowdesk', category: 'Product / Interface', label: 'Product / interface concept', context: 'A workflow automation dashboard with clear system diagrams and interface states.', tone: 'from-plum to-violet', featured: true,
    challenge: 'Automation tools often hide what is happening. The concept explores how a small team could see, trust and adjust its workflows at a glance.',
    approach: 'Start from the questions an owner asks (what ran, what failed, what is next) and design the dashboard and diagram views around them.',
    delivered: ['Dashboard concept screens', 'Workflow diagram language', 'Loading, success and error states'],
    result: 'A self-initiated concept. No client, launch or performance results are claimed.' },
  { slug: 'atelier-bloom', title: 'Atelier Bloom', category: 'Branding', label: 'Self-initiated concept', context: 'A premium beauty and wellness identity with editorial typography and service website screens.', tone: 'from-midnight to-plum',
    challenge: 'How can a wellness brand feel premium and warm without becoming generic?',
    approach: 'Pair a high-contrast serif with soft colour and generous space, then carry it across identity and web screens.',
    delivered: ['Logo concept and variations', 'Colour and type system', 'Service website screens'],
    result: 'A self-initiated concept. No client, launch or performance results are claimed.' },
  { slug: 'sugar-stack', title: 'Sugar Stack', category: 'Branding', label: 'Self-initiated concept', context: 'A bold dessert brand system with packaging mockups and a mascot-led graphic language.', tone: 'from-violet to-pink',
    challenge: 'How can a small treats brand be instantly recognisable on a shelf and on social feeds?',
    approach: 'Use confident colour blocking, a playful character and packaging-led compositions.',
    delivered: ['Brand system', 'Packaging mockups', 'Social tile set'],
    result: 'A self-initiated concept. No client, launch or performance results are claimed.' },
  { slug: 'studio-form', title: 'Studio Form', category: 'Websites', label: 'Self-initiated concept', context: 'A minimal architecture and interior studio website with grid-led layouts and a project gallery.', tone: 'from-plum to-pink',
    challenge: 'How can a visual practice show its work quietly but clearly?',
    approach: 'Let the grid and imagery lead, with restrained type and obvious paths to enquire.',
    delivered: ['Responsive page designs', 'Project gallery layout', 'Enquiry flow'],
    result: 'A self-initiated concept. No client, launch or performance results are claimed.' },
  { slug: 'nailroom-booking', title: 'Nailroom Booking', category: 'Websites', label: 'Concept build', context: 'A service-business booking website concept with service selection, availability and enquiry.', tone: 'from-lavender to-violet',
    challenge: 'Customers should not need DMs to find out what is offered and when they can book.',
    approach: 'Make services, availability and the booking step the centre of the site.',
    delivered: ['Service selection screens', 'Availability and enquiry flow', 'Mobile-first layouts'],
    result: 'A concept build. It is not a commissioned client project and no results are claimed.' },
  { slug: 'harbor-table', title: 'Harbor Table', category: 'Websites', label: 'Self-initiated concept', context: 'A neighbourhood restaurant website concept with menu, hours and reservation enquiry.', tone: 'from-midnight to-violet',
    challenge: 'Local diners want the menu, hours and a way to ask about a table, fast, on a phone.',
    approach: 'Put practical information first and keep the visual world warm and uncluttered.',
    delivered: ['Menu and hours pages', 'Reservation enquiry form', 'Responsive layouts'],
    result: 'A self-initiated concept. No client, launch or performance results are claimed.' },
];

export const HOME_FAQS: Faq[] = [
  { q: 'What does Sangfroid do?', a: 'Sangfroid is a creative-technology studio that helps businesses build a stronger digital presence through brand identity, website design and development, and, in development, practical automation.' },
  { q: 'What is included in brand identity?', a: 'A logo with approved variations, a colour palette, typography, basic usage guidance, three designed Instagram posts to pin to your profile, and exported files.' },
  { q: 'What is included in a website project?', a: 'Discovery, site structure, content guidance, custom responsive design and development, agreed functionality, basic technical SEO, testing, deployment and handover. Functionality depends on scope.' },
  { q: 'Do you offer AI and automation?', a: 'It is in development. We are preparing discovery-led automation work such as enquiry routing and appointment reminders, and we do not sell it as a ready service yet.' },
  { q: 'How much do your services cost?', a: 'We do not publish fixed prices. Cost depends on scope: pages, content readiness, integrations and third-party fees. Tell us about your project to get a relevant next step.' },
  { q: 'Is the work on this site from real clients?', a: 'The projects shown are self-initiated concepts and are labelled as such. Real client work will be added only with permission.' },
  { q: 'How do I start a project?', a: 'Use the Start a Project form with a short description of your business and what you want to achieve.' },
];
