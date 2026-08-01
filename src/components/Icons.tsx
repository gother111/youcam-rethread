interface IconProps {
  size?: number;
}

export function Chevron({ size = 22 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heart({ size = 20 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" />
    </svg>
  );
}

export function Shirt({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m8 4 4 2 4-2 4 3-2 4-2-1v10H8V10l-2 1-2-4 4-3Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
    </svg>
  );
}

export function Measure({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m4 17 13-13 3 3L7 20H4v-3Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
      <path d="m14 7 3 3M11 10l2 2M8 13l3 3" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function Tape({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 8.5A4.5 4.5 0 0 1 8.5 4H16a4 4 0 0 1 4 4v4.5a3.5 3.5 0 0 1-3.5 3.5H7.5A3.5 3.5 0 0 1 4 12.5v-4Z" stroke="currentColor" strokeWidth="1.45" />
      <circle cx="9" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.35" />
      <path d="M14 16v3M17 16v2M20 14v5H7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function Texture({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 3v18M11 3v18M17 3v18M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

export function Layers({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
      <path d="m4 12 8 4 8-4M4 16.5l8 4 8-4" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Walk({ size = 28 }: IconProps) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="13" cy="4" r="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="m10 20 2-7-3-2-2 4M12 7l3 2 3 1M12 13l4 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
