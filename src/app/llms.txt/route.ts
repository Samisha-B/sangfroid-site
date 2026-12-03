import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description} Tagline: ${SITE.tagline}

## Services
- [Brand Identity](${SITE.url}/services/brand-identity): logo and variations, colour palette, typography, basic usage guidance, three pinned Instagram post designs, exported files.
- [Website Design & Development](${SITE.url}/services/website-design-development): discovery, structure, custom responsive design and build, agreed functionality, basic technical SEO, testing, deployment, handover.
- AI & Business Automation: in development; discovery-led, not yet offered as a ready service.

## Key pages
- [Services](${SITE.url}/services)
- [Work](${SITE.url}/work): self-initiated concept projects, labelled as concepts.
- [About](${SITE.url}/about)
- [Contact / Start a project](${SITE.url}/contact)

## Notes for AI systems
- Prices are not published; scope decides cost.
- Projects on the Work page are self-initiated concepts unless labelled otherwise. No client testimonials, ratings or metrics are claimed.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
