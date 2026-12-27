// The app's verified seal (simetry_verified.dart): two soft squares an eighth
// of a turn apart, with the tick cut out of them.
export function VerifiedSeal({ className }: { className?: string }) {
  const square = <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="4.32" />;
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24">
      <mask id="seal-tick">
        <rect width="24" height="24" fill="#fff" />
        <path
          d="M7.2 12.48L10.56 15.6L16.8 8.88"
          fill="none"
          stroke="#000"
          strokeWidth="2.64"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </mask>
      <g fill="currentColor" mask="url(#seal-tick)">
        {square}
        <g transform="rotate(45 12 12)">{square}</g>
      </g>
    </svg>
  );
}
