import React from 'react';

export default function AwaLogo({ showSubLabel = true }) {
  return (
    <svg
      className="w-full h-full"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="50" fill="#E11D1D" />
      <circle cx="53" cy="43" r="19" fill="#FDE047" />
      <path
        d="M36 60 C38 47, 45 36, 54 34 C61 33, 66 39, 66 47 C72 47, 79 49, 82 56 L80 62 L36 62 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M47 34 C46 26, 51 24, 53 28 C55 22, 62 23, 61 29 C65 27, 67 31, 63 36 C58 34, 52 34, 47 34 Z"
        fill="#DC2626"
        stroke="#111111"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="51" cy="41" r="1.9" fill="#111111" />
      <circle cx="57" cy="41" r="1.9" fill="#111111" />
      <path
        d="M48 45 L56 44 L59 48 L51 50 Z"
        fill="#FACC15"
        stroke="#111111"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {showSubLabel && (
        <path
          d="M51 50 C49 55, 53 58, 56 54 C57 52, 55 49, 51 50 Z"
          fill="#DC2626"
          stroke="#111111"
          strokeWidth="1.4"
        />
      )}
      <path
        d="M26 48 C25 44, 29 43, 33 43 C34 37, 37 33, 40 34 C42 35, 41 41, 39 44 C42 45, 43 49, 41 53 C40 57, 36 59, 31 59 C26 59, 24 55, 26 48 Z"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {showSubLabel && (
        <>
          <path
            d="M27 49 H34 M27 53 H34 M28 56 H34"
            stroke="#111111"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <polygon points="24,70 43,72 36,78" fill="#991B1B" />
        </>
      )}
      <polygon points="15,57 87,62 86,75 14,70" fill="#111111" />
      <text
        x="19"
        y="69"
        fill="#FDE047"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="14"
        letterSpacing="0.5"
        transform="rotate(4 19 69)"
      >
        AWA
      </text>
      <text
        x="54"
        y="67.5"
        fill="#FFFFFF"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="6.2"
        letterSpacing="0.3"
        transform="rotate(4 54 67.5)"
      >
        FRIED
      </text>
      <text
        x="54"
        y="73.5"
        fill="#FFFFFF"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="6.2"
        letterSpacing="0.3"
        transform="rotate(4 54 73.5)"
      >
        CHICKEN
      </text>
      {showSubLabel && (
        <text
          x="50"
          y="84.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="800"
          fontSize="5.5"
          letterSpacing="0.6"
        >
          AWA INDONESIA
        </text>
      )}
    </svg>
  );
}
