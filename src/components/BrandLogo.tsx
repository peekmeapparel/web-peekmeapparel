import React, { useState } from 'react';

interface BrandLogoProps {
  logoUrl?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ logoUrl, className = 'h-9 sm:h-10 w-auto' }) => {
  const [imgError, setImgError] = useState(false);

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt="Peek Me Apparel"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-contain rounded mix-blend-screen`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 260 116"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Peek Me Apparel Logo"
    >
      <rect width="260" height="116" fill="#0d0d0d" />
      <path
        d="M122 25 C122 9, 146 9, 146 23 C146 31, 134 34, 131 41 C130 43, 130 45, 130 46"
        fill="none"
        stroke="#e4cea4"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M130 46 C100 54, 48 64, 24 72 C19 74, 19 78, 22 80"
        fill="none"
        stroke="#e4cea4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M130 46 C160 54, 212 64, 236 72 C241 74, 241 78, 238 80"
        fill="none"
        stroke="#e4cea4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <text
        x="130"
        y="88"
        textAnchor="middle"
        fill="#e4cea4"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="52"
        fontWeight="600"
        letterSpacing="0.5"
      >
        Peek Me
      </text>
      <g>
        <path d="M77 75 C80.5 71, 86.5 71, 90 75 C86.5 78.5, 80.5 78.5, 77 75 Z" fill="#171717" />
        <path d="M78 75 C81 72, 86 72, 89 75 C86 77.6, 81 77.6, 78 75 Z" fill="#e4cea4" />
        <circle cx="83.5" cy="75" r="2.2" fill="#0d0d0d" />
        <circle cx="84.2" cy="74.3" r="0.7" fill="#ffffff" />
        <path d="M107 75 C110.5 71, 116.5 71, 120 75 C116.5 78.5, 110.5 78.5, 107 75 Z" fill="#171717" />
        <path d="M108 75 C111 72, 116 72, 119 75 C116 77.6, 111 77.6, 108 75 Z" fill="#e4cea4" />
        <circle cx="113.5" cy="75" r="2.2" fill="#0d0d0d" />
        <circle cx="114.2" cy="74.3" r="0.7" fill="#ffffff" />
      </g>
      <text
        x="130"
        y="106"
        textAnchor="middle"
        fill="#e4cea4"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="13"
        fontWeight="500"
        letterSpacing="6.5"
      >
        APPAREL
      </text>
    </svg>
  );
};
