import { ImageResponse } from 'next/og';

export const alt = 'Sangfroid: You Grow. We Handle.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg,#35104F,#170B1D)', color: '#FFF0E8' }}>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 10 }}>SANGFROID</div>
        <div style={{ display: 'flex', fontSize: 96, marginTop: 24 }}>You Grow. We Handle.</div>
        <div style={{ display: 'flex', fontSize: 30, marginTop: 24, color: '#C7A5E8' }}>Brand identity · Websites · Practical technology</div>
      </div>
    ),
    size,
  );
}
