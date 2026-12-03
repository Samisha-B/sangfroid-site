export default function Star({ className = '' }: { className?: string }) {
  return (
    <svg viewBox='0 0 24 24' aria-hidden='true' className={className} fill='currentColor'>
      <path d='M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12 6.2-.6 11.4-5.8 12-12z' />
    </svg>
  );
}
