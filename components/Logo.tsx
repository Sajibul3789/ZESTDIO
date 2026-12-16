import Link from "next/link";

export function LogoMark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="105 30 475 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ZESTDIO"
    >
      <g fill="currentColor">
        {/* Z */}
        <path d="M113 39 H179 V52.5 L140.5 104.5 H179 V119 H113 V105.5 L151.5 53.5 H113 Z" />

        {/* E (three bars) */}
        <rect x="185" y="39" width="57" height="15" />
        <rect x="185" y="71.5" width="48" height="15" />
        <rect x="185" y="104" width="57" height="15" />

        {/* S */}
        <path d="M311 38.5 H282 C259 38.5 246 48.5 246 63 C246 75 256 82.5 273 85.5 L287 88.5 C294 90 297 93 297 96.5 C297 101.5 292 103.5 283 103.5 H246 V119 H285 C303 119 313 109.5 313 95 C313 82 303 75 286 71.5 L272 68.5 C265 67 262 64 262 60.5 C262 56.5 266 54 274 54 H311 Z" />

        {/* T */}
        <path d="M318 39 H383 V54 H358.5 V119 H342.5 V54 H318 Z" />

        {/* D */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M391 39 H418 C444 39 462 55 462 79 C462 103 444 119 418 119 H391 V39 Z M407 54.5 V103.5 H416 C433 103.5 446 94 446 79 C446 64 433 54.5 416 54.5 H407 Z"
        />

        {/* I */}
        <rect x="471" y="39" width="16" height="80" />

        {/* O */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M532.5 37.5 C555.5 37.5 573 55 573 79 C573 103 555.5 120.5 532.5 120.5 C509.5 120.5 492 103 492 79 C492 55 509.5 37.5 532.5 37.5 Z M532.5 53.5 C518 53.5 508 64 508 79 C508 94 518 104.5 532.5 104.5 C547 104.5 557 94 557 79 C557 64 547 53.5 532.5 53.5 Z"
        />
      </g>
    </svg>
  );
}

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center text-white transition-opacity hover:opacity-90"
    >
      <LogoMark className={compact ? "h-6 w-auto" : "h-7 w-auto sm:h-8"} />
    </Link>
  );
}
