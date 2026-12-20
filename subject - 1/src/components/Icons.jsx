export function SealEmblem({ className = '' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer sacred shrine ring */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeDasharray="5 4"
        opacity="0.65"
      />
      <circle
        cx="32"
        cy="32"
        r="24"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.9"
      />
      {/* Symmetrical Heian mark (Ryomen four-point crest) */}
      <path
        d="M32 7 L38 22 L54 16 L43 32 L54 48 L38 42 L32 57 L26 42 L10 48 L21 32 L10 16 L26 22 Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
        opacity="0.88"
      />
      {/* Twin diagonal cleave marks */}
      <path
        d="M17 17 L47 47 M47 17 L17 47"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.45"
      />
      {/* Four-eyed center motif */}
      <path
        d="M21 28 Q26 24 30 28 Q26 32 21 28 Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M43 28 Q38 24 34 28 Q38 32 43 28 Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M23 36 Q26.5 34 29.5 36.5 Q26.5 39 23 36 Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M41 36 Q37.5 34 34.5 36.5 Q37.5 39 41 36 Z"
        fill="currentColor"
        opacity="0.72"
      />
      {/* Central forehead mark */}
      <path d="M32 19 L34 23 L32 26 L30 23 Z" fill="currentColor" />
    </svg>
  )
}

export function MailIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M3.2 5.4 L10 10.7 L16.8 5.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LockIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <rect
        x="3.5"
        y="9"
        width="13"
        height="8"
        rx="1.8"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="10" cy="13" r="1.2" fill="currentColor" />
    </svg>
  )
}

export function UserIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="10" cy="6.8" r="3.2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M3.8 16.5c.8-2.9 3.3-4.7 6.2-4.7s5.4 1.8 6.2 4.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function EyeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.2 10s2.9-5 7.8-5 7.8 5 7.8 5-2.9 5-7.8 5-7.8-5-7.8-5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function EyeOffIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.3 3.3l13.4 13.4M8.4 8.5a2.3 2.3 0 0 0 3.1 3.1M5.6 5.8C3.5 7.2 2.2 10 2.2 10s2.9 5 7.8 5c1.5 0 2.9-.5 4-1.2M8.7 5.1c.4-.1.9-.1 1.3-.1 4.9 0 7.8 5 7.8 5a13.4 13.4 0 0 1-2.1 2.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.2 8.2L6.5 11.5L12.8 4.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 10h12m-4.5-4.5L16 10l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BoltIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M11.2 2L4.5 11h5l-.8 7L15.5 9h-5l.7-7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ShieldCheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.8L4.5 6v5.7c0 4.9 3.2 8.9 7.5 10.5 4.3-1.6 7.5-5.6 7.5-10.5V6L12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.1l2.4 2.4 4.6-4.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GoogleIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M18.2 10.2c0-.6-.1-1.2-.2-1.8H10v3.4h4.6a3.9 3.9 0 0 1-1.7 2.6v2.2h2.7c1.6-1.5 2.6-3.7 2.6-6.4Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M10 18.5c2.3 0 4.2-.8 5.6-2l-2.7-2.2c-.8.5-1.8.8-2.9.8-2.2 0-4.1-1.5-4.8-3.5H2.4v2.2A8.5 8.5 0 0 0 10 18.5Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M5.2 11.6a5.1 5.1 0 0 1 0-3.2V6.2H2.4a8.5 8.5 0 0 0 0 7.6l2.8-2.2Z"
        fill="currentColor"
        opacity="0.55"
      />
      <path
        d="M10 4.9c1.3 0 2.4.4 3.3 1.3l2.4-2.4A8.4 8.4 0 0 0 10 1.5a8.5 8.5 0 0 0-7.6 4.7l2.8 2.2c.7-2 2.6-3.5 4.8-3.5Z"
        fill="currentColor"
        opacity="0.82"
      />
    </svg>
  )
}

export function GitHubIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 1.6a8.4 8.4 0 0 0-2.65 16.37c.42.08.58-.18.58-.4v-1.4c-2.34.5-2.83-1.13-2.83-1.13-.38-.97-.93-1.23-.93-1.23-.77-.52.05-.51.05-.51.84.06 1.29.87 1.29.87.75 1.28 1.97.91 2.45.7.08-.55.3-.92.54-1.13-1.87-.21-3.83-.93-3.83-4.15 0-.92.33-1.67.86-2.26-.09-.21-.37-1.07.08-2.23 0 0 .7-.23 2.31.86a8.06 8.06 0 0 1 4.2 0c1.6-1.09 2.31-.86 2.31-.86.45 1.16.17 2.02.08 2.23.54.59.86 1.34.86 2.26 0 3.23-1.97 3.94-3.84 4.14.3.26.57.78.57 1.56v2.32c0 .22.15.49.58.4A8.4 8.4 0 0 0 10 1.6Z"
      />
    </svg>
  )
}

export function DiscordIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.1 4.7a13.4 13.4 0 0 0-3.3-1l-.4.8a11.8 11.8 0 0 0-4.8 0l-.4-.8c-1.1.2-2.2.5-3.3 1C1.8 7.8 1.3 10.8 1.5 13.8a13.6 13.6 0 0 0 4.1 2l.9-1.4a8.8 8.8 0 0 1-1.3-.6l.3-.2a9.8 9.8 0 0 0 9 0l.3.2c-.4.3-.9.5-1.3.6l.9 1.4a13.5 13.5 0 0 0 4.1-2c.3-3.5-.5-6.5-2.4-9.1ZM7.2 12c-.8 0-1.4-.7-1.4-1.6 0-.9.6-1.6 1.4-1.6.8 0 1.5.7 1.4 1.6 0 .9-.6 1.6-1.4 1.6Zm5.6 0c-.8 0-1.4-.7-1.4-1.6 0-.9.6-1.6 1.4-1.6.8 0 1.5.7 1.4 1.6 0 .9-.6 1.6-1.4 1.6Z" />
    </svg>
  )
}
