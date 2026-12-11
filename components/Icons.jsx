export function FishIcon(props) {
  return (
    <svg viewBox="0 0 64 32" aria-hidden="true" {...props}>
      <path d="M2 16c10-12 30-14 44-4l14-8-4 12 4 12-14-8C32 30 12 28 2 16z" fill="currentColor" />
      {props.withEye && <circle cx="14" cy="14" r="2" fill="#0b2540" />}
    </svg>
  );
}

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2 };

export const socialIcons = {
  instagram: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" {...stroke} />
      <circle cx="12" cy="12" r="4" {...stroke} />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" {...stroke} strokeLinecap="round" />
      <path d="M14 3c.5 3 2.5 5 6 5" {...stroke} strokeLinecap="round" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" {...stroke} />
      <path d="M10 9l5 3-5 3z" fill="currentColor" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8z" {...stroke} strokeLinejoin="round" />
    </svg>
  ),
};
