function Svg({ children, className = 'h-5 w-5', viewBox = '0 0 24 24', strokeWidth = 1.75, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function LogoMark({ className = 'h-6 w-6' }) {
  return (
    <Svg className={className} strokeWidth={1.8}>
      <rect x="3" y="4" width="18" height="16" rx="4" />
      <path d="M10 9.25L15.25 12L10 14.75V9.25Z" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function HomeIcon({ className = 'h-5 w-5' }) {
  return (
    <Svg className={className}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V9.5" />
      <path d="M9.75 20.5V14.5a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 1v6" />
    </Svg>
  );
}

export function SearchIcon({ className = 'h-5 w-5' }) {
  return (
    <Svg className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.65-3.65" />
    </Svg>
  );
}

export function HeartIcon({ className = 'h-5 w-5', filled = false }) {
  return (
    <Svg className={className}>
      <path
        d="M12 20.25s-7.5-4.6-9.35-8.9C1.15 7.9 3.3 4.5 6.85 4.5c2.1 0 3.7 1.15 5.15 2.85 1.45-1.7 3.05-2.85 5.15-2.85 3.55 0 5.7 3.4 4.2 6.85-1.85 4.3-9.35 8.9-9.35 8.9Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  );
}

export function BookmarkIcon({ className = 'h-5 w-5', filled = false }) {
  return (
    <Svg className={className}>
      <path
        d="M6.5 4.5h11a1 1 0 0 1 1 1v15l-6.5-4.25L5.5 20.5v-15a1 1 0 0 1 1-1Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  );
}

export function StarIcon({ className = 'h-4 w-4', filled = true }) {
  return (
    <Svg className={className} strokeWidth={1.6}>
      <path
        d="M12 3.25l2.62 5.31 5.86.85-4.24 4.13 1 5.84L12 16.62l-5.24 2.76 1-5.84-4.24-4.13 5.86-.85L12 3.25Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  );
}

export function PlayIcon({ className = 'h-4 w-4', filled = true }) {
  return (
    <Svg className={className} strokeWidth={1.75}>
      <path
        d="M7 5.25L18.5 12L7 18.75V5.25Z"
        fill={filled ? 'currentColor' : 'none'}
      />
    </Svg>
  );
}

export function ChevronLeftIcon({ className = 'h-5 w-5' }) {
  return (
    <Svg className={className}>
      <path d="M15 18l-6-6 6-6" />
    </Svg>
  );
}

export function ChevronRightIcon({ className = 'h-5 w-5' }) {
  return (
    <Svg className={className}>
      <path d="M9 18l6-6-6-6" />
    </Svg>
  );
}

export function CloseIcon({ className = 'h-5 w-5' }) {
  return (
    <Svg className={className}>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </Svg>
  );
}

export function FilmIcon({ className = 'h-8 w-8' }) {
  return (
    <Svg className={className} strokeWidth={1.5}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M7.5 4v16" />
      <path d="M16.5 4v16" />
      <path d="M3 9.25h4.5" />
      <path d="M3 14.75h4.5" />
      <path d="M16.5 9.25H21" />
      <path d="M16.5 14.75H21" />
      <path d="M7.5 12h9" />
    </Svg>
  );
}

export function AlertCircleIcon({ className = 'h-6 w-6' }) {
  return (
    <Svg className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5" />
      <circle cx="12" cy="16" r="0.6" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function KeyIcon({ className = 'h-6 w-6' }) {
  return (
    <Svg className={className}>
      <circle cx="8.5" cy="12" r="4" />
      <path d="M12.5 12H21" />
      <path d="M18 12v3" />
      <path d="M15.25 12v2.25" />
    </Svg>
  );
}

export function RefreshIcon({ className = 'h-4 w-4' }) {
  return (
    <Svg className={className}>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 4v4.5h-4.5" />
    </Svg>
  );
}

export function TrashIcon({ className = 'h-4 w-4' }) {
  return (
    <Svg className={className}>
      <path d="M4.5 6.5h15" />
      <path d="M9.5 4h5" />
      <path d="M7 6.5l.8 12.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L17 6.5" />
      <path d="M10 10.5v5.5" />
      <path d="M14 10.5v5.5" />
    </Svg>
  );
}
