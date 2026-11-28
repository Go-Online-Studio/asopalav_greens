import React from 'react';
import { Phone } from 'lucide-react';
import { useWhatsAppUrl, DEFAULT_WHATSAPP_NUMBER } from '../utils/whatsapp';

interface FloatingActionButtonsProps {
  phoneNumber?: string;
  whatsappMessage?: string;
}

export const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  phoneNumber = '+918155089958',
  whatsappMessage = 'Hello Asopalav Greens, I would like to inquire for a celebration.',
}) => {
  const whatsappUrl = useWhatsAppUrl(whatsappMessage, DEFAULT_WHATSAPP_NUMBER);

  return (
    <aside
      aria-label="Quick contact shortcuts"
      className="fixed bottom-6 right-5 sm:right-6 z-40 flex flex-col items-center gap-3 pointer-events-auto"
    >
      {/* WhatsApp FAB Button (Circular) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="set-url-target group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg shadow-[#25D366]/30 border-2 border-white/60 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      >
        <span className="sr-only">Chat on WhatsApp</span>
        {/* Subtle pulsing background ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 176 176"
          className="w-full h-full relative z-10 p-0.5"
          aria-hidden="true"
        >
          <g>
            <g data-name="Layer 2">
              <g data-name="09.whatsapp">
                <circle cx="88" cy="88" r="88" fill="#29a71a" opacity="1" />
                <g fill="#fff">
                  <path
                    d="M126.8 49.2a54.57 54.57 0 0 0-87.42 63.13l-5.79 28.11a2.08 2.08 0 0 0 .33 1.63 2.11 2.11 0 0 0 2.24.87l27.55-6.53A54.56 54.56 0 0 0 126.8 49.2m-8.59 68.56a42.74 42.74 0 0 1-49.22 8l-3.84-1.9-16.89 4 .05-.21 3.5-17-1.88-3.71a42.72 42.72 0 0 1 7.86-49.59 42.73 42.73 0 0 1 60.42 0 2 2 0 0 0 .22.22 42.72 42.72 0 0 1-.22 60.19"
                    fill="#ffffff"
                  />
                  <path
                    d="M116.71 105.29c-2.07 3.26-5.34 7.25-9.45 8.24-7.2 1.74-18.25.06-32-12.76l-.17-.15C63 89.41 59.86 80.08 60.62 72.68c.42-4.2 3.92-8 6.87-10.48a3.93 3.93 0 0 1 6.15 1.41l4.45 10a3.91 3.91 0 0 1-.49 4l-2.25 2.92a3.87 3.87 0 0 0-.35 4.32c1.26 2.21 4.28 5.46 7.63 8.47 3.76 3.4 7.93 6.51 10.57 7.57a3.82 3.82 0 0 0 4.19-.88l2.61-2.63a4 4 0 0 1 3.9-1l10.57 3a4 4 0 0 1 2.24 5.91"
                    fill="#ffffff"
                  />
                </g>
              </g>
            </g>
          </g>
        </svg>

        {/* Hover Tooltip (Desktop) */}
        <span className="absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-[#2A1C16] text-[#FAF7F2] text-xs font-sans whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md hidden sm:block">
          WhatsApp Us
        </span>
      </a>

      {/* Phone Call FAB Button (Circular) */}
      <a
        href={`tel:${phoneNumber}`}
        aria-label="Call Asopalav Greens"
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#721B24] hover:bg-[#8A242E] text-[#FAF7F2] flex items-center justify-center shadow-lg shadow-wine-950/40 border-2 border-[#C5A880]/60 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none"
      >
        <span className="sr-only">Call Phone</span>
        <Phone className="w-5 h-5 sm:w-6 sm:h-6 relative z-10" />

        {/* Hover Tooltip (Desktop) */}
        <span className="absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-[#2A1C16] text-[#FAF7F2] text-xs font-sans whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md hidden sm:block">
          Call +91 81550 89958
        </span>
      </a>
    </aside>
  );
};

export default FloatingActionButtons;

