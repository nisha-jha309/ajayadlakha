import { memo } from 'react';

/**
 * Centralized, zero-dependency registry of approved lightweight SVG icons.
 * Stores only minimal vector paths; MongoDB stores string identifiers only.
 */
const ICON_PATHS = {
  valuation: (
    <path d="M3 21h18M5 18v-5h4v5m3 0V9h4v9m3 0V4h2v14M4 9l6-4 4 1 6-4" />
  ),
  pricing: (
    <>
      <path d="M3 4h10l8 8-9 9-9-9z" />
      <circle cx="7.5" cy="8" r="1.5" />
      <path d="m11 15 5-5m-4 0h.01m4 5h.01" />
    </>
  ),
  talent: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v3" />
    </>
  ),
  growth: <path d="M3 3v18h18M6 16l5-5 4 3 6-8m-5 0h5v5" />,
  foundation: (
    <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-7h6v7M3 11l9-8 9 8" />
  ),
  idea: (
    <path d="M9 18h6m-5 3h4M8 15c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7v1H8zM12 1v-1" />
  ),
  battlefield: <path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16" />,
  position: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="m12 12 9-9" />
    </>
  ),
  humanise: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2M9 7h.01M15 7h.01" />
    </>
  ),
  message: <path d="M3 4h18v13H10l-5 4v-4H3zM7 8h10M7 12h7" />,
  storytelling: (
    <path d="M12 5C8 2 5 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-6-2-10 1zM12 5v16M5 8h4m6 0h4M5 12h4m6 0h4" />
  ),
  identity: (
    <>
      <path d="m12 3 9 9-9 9-9-9zM12 3v18M3 12h18" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
};

// Backward-compatible alias so CMS key "positioning" renders the exact same icon as "position"
ICON_PATHS.positioning = ICON_PATHS.position;

export const APPROVED_ICON_OPTIONS = [
  { key: 'valuation', label: 'Valuation / Growth Chart' },
  { key: 'pricing', label: 'Pricing Tag' },
  { key: 'talent', label: 'Talent / Team' },
  { key: 'growth', label: 'Consistent Growth' },
  { key: 'foundation', label: 'Foundation / Structure' },
  { key: 'idea', label: 'Idea / Lightbulb' },
  { key: 'battlefield', label: 'Battlefield / Map' },
  { key: 'position', label: 'Position / Target' },
  { key: 'positioning', label: 'Positioning / Target' },
  { key: 'humanise', label: 'Humanise / Persona' },
  { key: 'message', label: 'Core Message' },
  { key: 'storytelling', label: 'Storytelling / Book' },
  { key: 'identity', label: 'Identity / Diamond' },
];

export const SiteIcon = memo(function SiteIcon({
  name,
  fallback = 'foundation',
  size = 40,
  className = 'line-icon',
}) {
  const paths = ICON_PATHS[name] || ICON_PATHS[fallback] || ICON_PATHS.foundation;
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1"
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      {paths}
    </svg>
  );
});
