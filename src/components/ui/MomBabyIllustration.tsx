import React from "react";

export function MomBabyIllustration() {
  return (
    <svg
      viewBox="0 0 280 280"
      className="h-60 w-60 sm:h-72 sm:w-72"
      role="img"
      aria-label="Ilustración cálida de mamá abrazando a su bebé"
    >
      <defs>
        <linearGradient id="haloGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde3df" />
          <stop offset="100%" stopColor="#eee6fb" />
        </linearGradient>
        <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6eb5b0" />
          <stop offset="100%" stopColor="#4f9b95" />
        </linearGradient>
      </defs>

      {/* Halo pastel de fondo */}
      <circle cx="140" cy="140" r="126" fill="url(#haloGrad)" />
      <circle cx="140" cy="140" r="96" fill="#ffffff" fillOpacity="0.6" />

      {/* Corazones flotantes */}
      <path
        d="M72 88c-4-7-15-5-15 3 0 6 15 15 15 15s15-9 15-15c0-8-11-10-15-3z"
        fill="#f27d63"
        opacity="0.85"
      />
      <path
        d="M214 76c-3-5-11-4-11 2 0 5 11 11 11 11s11-6 11-11c0-6-8-7-11-2z"
        fill="#f4978e"
        opacity="0.8"
      />

      {/* Cabello mamá */}
      <path
        d="M94 114c0-34 22-56 46-56s46 22 46 56v52H94v-52z"
        fill="#5b3a2e"
      />

      {/* Cuerpo mamá */}
      <path
        d="M74 222c4-42 32-66 66-66s62 24 66 66H74z"
        fill="url(#shirtGrad)"
      />

      {/* Rostro mamá */}
      <circle cx="140" cy="108" r="30" fill="#f5c6a5" />
      <path
        d="M112 96c8-18 46-22 56 0-12-8-42-8-56 0z"
        fill="#5b3a2e"
      />
      {/* Ojos cerrados sonrientes */}
      <path
        d="M126 108c2 3 6 3 8 0M146 108c2 3 6 3 8 0"
        stroke="#4a2c20"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="122" cy="115" r="4" fill="#f28482" opacity="0.5" />
      <circle cx="158" cy="115" r="4" fill="#f28482" opacity="0.5" />
      <path
        d="M133 121c4 4 10 4 14 0"
        stroke="#a85748"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Bebé envuelto en mantita coral suave */}
      <ellipse cx="142" cy="178" rx="34" ry="30" fill="#fbd2c9" />
      <circle cx="142" cy="152" r="20" fill="#f7cfb2" />
      <path
        d="M134 150c1.5 2 4 2 5.5 0M144.5 150c1.5 2 4 2 5.5 0"
        stroke="#5b3a2e"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M138 159c2.5 2.5 5.5 2.5 8 0"
        stroke="#b56555"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Brazos de mamá abrazando */}
      <path
        d="M88 182c12 18 32 24 52 22M192 182c-12 18-32 24-52 22"
        stroke="#f5c6a5"
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
