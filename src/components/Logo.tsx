export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  // PLACEHOLDER mark: replace with the final custom SVG ("The Shift").
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none">
      <circle cx="18" cy="24" r="14" fill="currentColor" opacity="0.9" />
      <rect x="20" y="10" width="20" height="28" fill="#783D46" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}
