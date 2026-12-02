import { useAccessibility } from '../context/AccessibilityContext';
import { buildWhatsAppUrl } from '../data/chatbot';

/**
 * Official WhatsApp floating action button.
 * - >= 640px: 56px-tall pill (#25D366, hover #1EBE5A) with 32px white glyph and high-contrast "WhatsApp" label.
 * - < 640px: 60px circle with 32px white glyph only and aria-label="Chat on WhatsApp".
 */
export function WhatsAppButton() {
  const { language } = useAccessibility();
  const href = buildWhatsAppUrl(language);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="senior-transition group inline-flex items-center justify-center w-[60px] h-[60px] sm:w-auto sm:min-h-[56px] sm:h-[56px] sm:pl-3.5 sm:pr-2.5 sm:gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] shadow-lg border-2 border-white whitespace-nowrap focus-visible:outline-[3px] focus-visible:outline-[var(--focus-ring)] focus-visible:outline-offset-[3px]"
    >
      {/* Official WhatsApp glyph (speech bubble with phone handset) */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 shrink-0 text-white"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3C8.82 3 3 8.71 3 15.75C3 18.42 3.84 20.9 5.27 22.95L3.67 28.72L9.68 27.17C11.61 28.25 13.74 28.86 16 28.86C23.18 28.86 29 23.15 29 16.11C29 9.07 23.18 3 16 3ZM16 26.55C13.94 26.55 12.01 25.95 10.37 24.92L9.97 24.67L6.4 25.59L7.35 22.17L7.08 21.75C5.93 19.99 5.31 17.93 5.31 15.75C5.31 9.97 10.1 5.29 16 5.29C21.9 5.29 26.69 9.97 26.69 15.75C26.69 21.53 21.9 26.55 16 26.55ZM21.85 18.69C21.53 18.53 19.95 17.77 19.65 17.66C19.36 17.55 19.15 17.5 18.93 17.82C18.72 18.14 18.1 18.85 17.91 19.06C17.73 19.27 17.54 19.3 17.22 19.14C16.9 18.98 15.86 18.64 14.63 17.57C13.68 16.74 13.03 15.71 12.84 15.39C12.66 15.07 12.82 14.9 12.98 14.74C13.13 14.59 13.31 14.37 13.47 14.18C13.63 13.99 13.69 13.86 13.79 13.65C13.9 13.44 13.84 13.25 13.76 13.09C13.68 12.93 13.04 11.38 12.78 10.75C12.52 10.13 12.26 10.22 12.06 10.21C11.88 10.2 11.66 10.2 11.45 10.2C11.24 10.2 10.89 10.28 10.6 10.6C10.3 10.92 9.48 11.67 9.48 13.22C9.48 14.77 10.62 16.27 10.78 16.48C10.94 16.69 13.02 19.94 16.25 21.31C17.02 21.64 17.62 21.84 18.09 21.98C18.86 22.22 19.56 22.19 20.11 22.11C20.73 22.02 22.01 21.34 22.28 20.6C22.55 19.86 22.55 19.22 22.47 19.09C22.39 18.96 22.17 18.85 21.85 18.69Z"
          fill="currentColor"
        />
      </svg>

      {/* High-contrast white label pill on >= 640px */}
      <span className="hidden sm:inline-flex items-center px-3.5 py-1 rounded-full bg-white text-[#0B3B1E] font-extrabold text-[18px] leading-tight shadow-xs">
        WhatsApp
      </span>
    </a>
  );
}
