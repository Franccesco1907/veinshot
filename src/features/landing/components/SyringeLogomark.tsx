import { useId } from "react";

/**
 * The Veinshot logo. It is drawn here and in `src/app/icon.svg` only, so a new
 * logo replaces these two files. The vein leaves from its right end.
 */
export function SyringeLogomark({ className }: { className?: string }) {
  const barrelId = useId();
  const barrel = { x: 26, y: 22, width: 132, height: 36, rx: 6 };

  return (
    <svg viewBox="10 18 174 44" className={className} aria-hidden="true" focusable="false">
      <clipPath id={barrelId}>
        <rect {...barrel} />
      </clipPath>
      <g clipPath={`url(#${barrelId})`}>
        <rect x="26" y="22" width="66" height="36" className="fill-arterial" />
        <rect x="92" y="22" width="66" height="36" className="fill-ink" />
      </g>
      <g className="stroke-current" fill="none" strokeWidth="3" strokeLinecap="round">
        <rect {...barrel} />
        <path d="M13 30V50M13 40H26M158 40H180" />
      </g>
      <g
        className="fill-bone font-sans"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.5"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <text x="59" y="40">
          vein
        </text>
        <text x="125" y="40">
          shot
        </text>
      </g>
    </svg>
  );
}
