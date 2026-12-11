import React from 'react';

export type FleboIllustrationType =
  | 'veins'
  | 'swelling'
  | 'heavy'
  | 'cramps'
  | 'varicose'
  | 'doppler'
  | 'other';

export function FleboAnatomicalGlyph({
  type,
  className = 'h-10 w-10 shrink-0',
}: {
  type: FleboIllustrationType;
  className?: string;
}) {
  switch (type) {
    case 'veins':
      // Delicate spider-vein branching schematic matching mockup
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path d="M24 24 L11 13 M17 18 L12 20 M16 17 L17 11" strokeWidth="1.5" />
            <path d="M24 24 L37 12 M31 18 L38 19 M30 18 L31 10" strokeWidth="1.5" />
            <path d="M24 24 L9 30 M16 27 L11 36 M17 27 L13 24" strokeWidth="1.4" />
            <path d="M24 24 L38 32 M31 28 L37 26 M30 28 L33 37" strokeWidth="1.4" />
            <path d="M24 24 L24 9 M24 16 L20 12 M24 15 L28 11" strokeWidth="1.3" />
            <path d="M24 24 L23 39 M23 32 L18 35 M23 33 L28 36" strokeWidth="1.3" />
            <circle cx="24" cy="24" r="2.2" fill="#6d38b8" stroke="none" />
          </g>
        </svg>
      );

    case 'swelling':
      // Lower leg & swollen ankle contour matching mockup
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M17 7 C17 15, 16 23, 17 30 C17 34, 15 37, 15 40 C15 42, 23 43, 33 42 C35 42, 35 39, 32 38 C28 37, 27 35, 27 31 C28 24, 30 15, 30 7"
              strokeWidth="1.7"
              fill="rgba(139,92,246,0.10)"
            />
            {/* Swelling puffiness rings around ankle */}
            <path d="M14 31 C12 33, 12 36, 14 38" strokeWidth="1.5" stroke="#7c3aed" />
            <path d="M30 31 C32.5 33, 32.5 36, 30 38" strokeWidth="1.5" stroke="#7c3aed" />
            <path d="M18 33 Q22.5 35.5 27 33" strokeWidth="1.2" strokeDasharray="2 2" stroke="#6d38b8" />
          </g>
        </svg>
      );

    case 'heavy':
      // Calf silhouette with radiating ache / heaviness waves matching mockup
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M19 6 C17 14, 16 20, 18 27 C19.5 32, 20 37, 20 42 M29 6 C31 14, 31 20, 28 27 C26.5 32, 26 37, 26 42"
              strokeWidth="1.7"
            />
            {/* Radiating ache arcs left & right */}
            <path d="M13 15 C10 18, 10 23, 13 26" strokeWidth="1.4" stroke="#7c3aed" />
            <path d="M9.5 13 C6 17.5, 6 23.5, 9.5 28" strokeWidth="1.15" stroke="#9d6be8" />
            <path d="M35 15 C38 18, 38 23, 35 26" strokeWidth="1.4" stroke="#7c3aed" />
            <path d="M38.5 13 C42 17.5, 42 23.5, 38.5 28" strokeWidth="1.15" stroke="#9d6be8" />
            {/* Downward heaviness arrow inside calf */}
            <path d="M23 15 V28 M20 25 L23 28.5 L26 25" strokeWidth="1.5" stroke="#6d38b8" />
          </g>
        </svg>
      );

    case 'cramps':
      // Calf muscle contraction / cramp lines matching mockup
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M18 6 C16 14, 15 21, 18 28 C19.5 32, 20 37, 19.5 42 M30 6 C32 14, 32 21, 29 28 C27.5 32, 27 37, 27.5 42"
              strokeWidth="1.7"
            />
            {/* Muscle cramp tension zigzag */}
            <path d="M24 13 L20.5 19 L25.5 21 L21.5 28" strokeWidth="1.9" stroke="#7c3aed" />
            <path d="M13.5 19 L10.5 21 L13.5 23" strokeWidth="1.3" stroke="#9d6be8" />
            <path d="M34.5 19 L37.5 21 L34.5 23" strokeWidth="1.3" stroke="#9d6be8" />
          </g>
        </svg>
      );

    case 'varicose':
      // Tortuous varicose vein along lower leg
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M16 6 C15 16, 15 26, 17 42 M32 6 C33 16, 33 26, 31 42"
              strokeWidth="1.6"
            />
            <path
              d="M24 8 C28 12, 20 16, 26 21 C31 25, 19 29, 25 35 C27 37, 23 39, 24 41"
              strokeWidth="2.3"
              stroke="#6d28d9"
            />
            <path d="M26 21 C29 20, 30 22, 29 24" strokeWidth="1.3" stroke="#9333ea" />
            <path d="M21 29 C18 28, 18 31, 20 32" strokeWidth="1.3" stroke="#9333ea" />
          </g>
        </svg>
      );

    case 'doppler':
      // Ultrasound Doppler probe + vascular wave
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <rect x="17" y="7" width="14" height="11" rx="4" strokeWidth="1.7" fill="rgba(139,92,246,0.12)" />
            <path d="M21 18 L19 24 H29 L27 18" strokeWidth="1.5" />
            <path d="M13 30 Q24 24 35 30" strokeWidth="1.5" stroke="#7c3aed" />
            <path d="M10 36 Q17 31 24 36 T38 36" strokeWidth="1.8" stroke="#5b21b6" />
          </g>
        </svg>
      );

    case 'other':
    default:
      // Double question mark matching mockup
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <g stroke="#4a2488" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 17 C14 12.5, 22 12.5, 22 17 C22 20.5, 18 21.5, 18 25" strokeWidth="2.2" />
            <circle cx="18" cy="30.5" r="1.4" fill="#4a2488" stroke="none" />
            <path d="M27 20 C27 16, 34 16, 34 20 C34 23, 30.5 24, 30.5 27" strokeWidth="2" stroke="#7c3aed" />
            <circle cx="30.5" cy="32" r="1.3" fill="#7c3aed" stroke="none" />
          </g>
        </svg>
      );
  }
}
