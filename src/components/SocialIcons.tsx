import type { SVGProps } from "react";

/** Minimal line-icon set for X / Instagram / LinkedIn — matches the footer's
 * stroke-based contact icons (mail/phone/pin) so social icons share the
 * same visual language instead of importing mismatched brand glyphs. */

export const XIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedInIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <circle cx="8" cy="9" r="0.6" fill="currentColor" stroke="none" />
    <path d="M8 11v6" strokeLinecap="round" />
    <path d="M12 17v-3.5a2 2 0 0 1 4 0V17" strokeLinecap="round" />
  </svg>
);

export const SOCIAL_LINKS = [
  { label: "X", href: "#", icon: XIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
];
