export default function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).split('<').join(String.fromCharCode(92) + 'u003c');
  return <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: json }} />;
}
