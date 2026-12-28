/** Two heartbeats, and then the vein goes flat. */
export function FlatlinePulse({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="xMinYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M-20 110H150L190 36L250 164L285 110H430L470 36L530 164L565 110H1460"
        fill="none"
        className="stroke-arterial"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
