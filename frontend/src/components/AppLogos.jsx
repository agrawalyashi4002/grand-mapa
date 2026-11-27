import React from 'react';

/**
 * Official WhatsApp Logo
 * Green circle · white speech-bubble · white phone handset
 */
export const WhatsAppIcon = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    className={`app-icon whatsapp-icon ${className}`}
  >
    {/* Green gradient background circle */}
    <defs>
      <linearGradient id="wa-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#60D669"/>
        <stop offset="100%" stopColor="#25D366"/>
      </linearGradient>
    </defs>
    <circle cx="24" cy="24" r="24" fill="url(#wa-grad)"/>

    {/* White speech bubble */}
    <path
      fill="white"
      d="M24 6.5C14.335 6.5 6.5 14.335 6.5 24c0 3.106.84 6.013 2.306 8.508L6.5 41.5l9.25-2.27A17.387 17.387 0 0 0 24 41.5c9.665 0 17.5-7.835 17.5-17.5S33.665 6.5 24 6.5z"
    />

    {/* Green handset inside the bubble */}
    <path
      fill="#25D366"
      d="M32.8 28.3c-.5-.3-2.9-1.4-3.3-1.6-.5-.2-.8-.2-1.1.2-.3.4-1.2 1.5-1.5 1.8-.3.3-.5.4-1 .1-.5-.2-2-.7-3.8-2.4-1.4-1.3-2.4-2.8-2.6-3.3-.3-.5 0-.7.2-1l.9-.9c.2-.2.3-.5.5-.7.2-.3.1-.5 0-.7-.1-.2-1.1-2.7-1.6-3.7-.4-.9-.8-.8-1.1-.8h-.9c-.3 0-.8.1-1.3.6-.4.4-1.7 1.7-1.7 4.2 0 2.4 1.8 4.8 2 5.1.3.3 3.5 5.3 8.4 7.5 1.2.5 2.1.8 2.8 1 1.2.4 2.3.3 3.1.2.9-.1 2.9-1.2 3.3-2.3.4-1.1.4-2.1.3-2.3-.1-.2-.4-.3-.9-.6z"
    />
  </svg>
);

/**
 * Official YouTube Logo — App Icon Style
 * Red rounded rectangle · white play triangle (matches app icon exactly)
 */
export const YouTubeIcon = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    className={`app-icon youtube-icon ${className}`}
  >
    {/* Red rounded-rect background — matches YouTube app icon shape */}
    <rect x="0" y="0" width="48" height="48" rx="10" ry="10" fill="#FF0000"/>

    {/* White play triangle — centred */}
    <polygon points="19,14 37,24 19,34" fill="white"/>
  </svg>
);

/**
 * Official Google Pay Logo — App Icon Style
 * Four overlapping coloured rounded rectangles:
 *   Blue (left), Green (top), Red (right), Yellow (bottom)
 */
export const GPayIcon = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    xmlns="http://www.w3.org/2000/svg"
    className={`app-icon gpay-icon ${className}`}
  >
    {/* White circle background so the coloured shapes pop cleanly */}
    <circle cx="24" cy="24" r="24" fill="white"/>

    {/* ── Blue rounded-rect (left / back layer) ── */}
    <rect x="6"  y="16" width="16" height="22" rx="8" ry="8" fill="#4285F4"/>

    {/* ── Yellow rounded-rect (bottom, slightly overlaps blue & red) ── */}
    <rect x="16" y="26" width="16" height="16" rx="8" ry="8" fill="#FBBC04"/>

    {/* ── Green rounded-rect (top, overlaps blue & red) ── */}
    <rect x="16" y="6"  width="16" height="16" rx="8" ry="8" fill="#34A853"/>

    {/* ── Red rounded-rect (right, front layer) ── */}
    <rect x="26" y="16" width="16" height="22" rx="8" ry="8" fill="#EA4335"/>
  </svg>
);

/**
 * Phone icon — kept as emoji per project requirement.
 * Exported as a React component wrapper for consistency.
 */
export const PhoneIcon = ({ size = 40, className = '' }) => (
  <span
    style={{ fontSize: size * 0.8, lineHeight: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    className={`app-icon phone-icon ${className}`}
    role="img"
    aria-label="Phone"
  >
    📞
  </span>
);

export default { WhatsAppIcon, YouTubeIcon, PhoneIcon, GPayIcon };
