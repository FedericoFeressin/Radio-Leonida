/**
 * Ilustración original de Vice City: atardecer de neón, antena de radio,
 * palmeras, skyline y costa. Sin fotografías ni logos de terceros.
 */
export function SunsetScene() {
  return (
    <svg
      className="sunset-scene"
      viewBox="0 0 600 750"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="ed-scene-halftone" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.5" fill="#ff4fa3" opacity="0.34" />
        </pattern>
        <pattern id="ed-scene-lines" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 24h24" stroke="#42d9e8" strokeOpacity="0.12" strokeWidth="1" />
        </pattern>
        <linearGradient id="ed-scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#111027" />
          <stop offset="53%" stopColor="#51254f" />
          <stop offset="78%" stopColor="#d84b76" />
          <stop offset="100%" stopColor="#18223e" />
        </linearGradient>
        <linearGradient id="ed-scene-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b0" />
          <stop offset="48%" stopColor="#ffb45e" />
          <stop offset="100%" stopColor="#ff4fa3" />
        </linearGradient>
        <clipPath id="ed-scene-sun-clip">
          <circle cx="404" cy="196" r="136" />
        </clipPath>
        <clipPath id="ed-scene-frame">
          <rect width="600" height="750" />
        </clipPath>
      </defs>

      <g clipPath="url(#ed-scene-frame)">
        <rect width="600" height="750" fill="url(#ed-scene-sky)" />
        <rect y="470" width="600" height="280" fill="url(#ed-scene-lines)" />

        <circle cx="404" cy="196" r="136" fill="url(#ed-scene-sun)" />
        <circle cx="404" cy="196" r="136" fill="none" stroke="#ffb45e" strokeWidth="3" />
        <g clipPath="url(#ed-scene-sun-clip)" stroke="#311c43" strokeWidth="9" opacity="0.8">
          <path d="M255 237h300M265 262h280M280 286h250M300 310h210" />
        </g>

        <g fill="#0b0c1c" stroke="#42d9e8" strokeWidth="1.5" opacity="0.94">
          <path d="M0 470v-50h36v-31h27v19h22v-55h36v117z" />
          <path d="M118 470v-63h24v-25h28v25h25v-51h35v114z" />
          <path d="M374 470v-39h28v-57h35v24h24v-41h29v50h31v-34h40v97z" />
        </g>

        <g fill="none" stroke="#090a17" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 484q27-112 10-232" strokeWidth="13" />
          <path d="M58 260q-16-47-52-46 25 13 50 53-2-51 23-75-7 37-16 79 29-40 66-34-35 10-70 35 42-18 71 4-43-9-77 9" strokeWidth="8" />
          <path d="M558 484q-29-96-16-191" strokeWidth="12" />
          <path d="M542 300q-14-41-48-43 24 14 46 49-3-44 20-65-6 32-13 68 26-35 56-28-29 10-59 30 37-16 63 5-37-9-67 8" strokeWidth="7" />
        </g>

        <rect y="470" width="600" height="280" fill="url(#ed-scene-halftone)" opacity="0.55" />

        <g fill="none" stroke="#080914" strokeWidth="3">
          <path d="M0 470h600" />
          <path d="M0 528c48-17 96-17 144 0s96 17 144 0 96-17 144 0 96 17 168 0" />
          <path d="M0 566c48-17 96-17 144 0s96 17 144 0 96-17 144 0 96 17 168 0" />
          <path d="M0 604c48-17 96-17 144 0s96 17 144 0 96-17 144 0 96 17 168 0" />
        </g>

        <g fill="none" stroke="#42d9e8" strokeWidth="4">
          <path d="M0 500c52-20 104-20 156 0s104 20 156 0 104-20 156 0 104 20 132 0" />
          <path d="M0 542c52-20 104-20 156 0s104 20 156 0 104-20 156 0 104 20 132 0" />
          <path d="M0 584c52-20 104-20 156 0s104 20 156 0 104-20 156 0 104 20 132 0" />
        </g>

        <g stroke="#ff4fa3" strokeWidth="3" strokeLinejoin="round">
          <path d="M332 631l13-22 30-12h81l28 18 19 7 9 19v15H323v-14z" fill="#0a0b19" />
          <path d="M363 601h36l-11 24h-42zM407 601h42l23 24h-66z" fill="#42d9e8" fillOpacity="0.24" />
          <path d="M320 650h195" fill="none" stroke="#42d9e8" strokeWidth="2" />
          <circle cx="360" cy="654" r="12" fill="#090a17" />
          <circle cx="480" cy="654" r="12" fill="#090a17" />
          <circle cx="360" cy="654" r="4" fill="#ffb45e" stroke="none" />
          <circle cx="480" cy="654" r="4" fill="#ffb45e" stroke="none" />
        </g>

        <g fill="none" stroke="#090a17" strokeWidth="6">
          <path d="M146 684 214 306 282 684" />
          <path d="M172 582h84M186 508h56M200 434h28M208 360h12" />
          <path d="M214 306v-56" />
        </g>
        <circle cx="214" cy="238" r="8" fill="#42d9e8" stroke="#090a17" strokeWidth="3" />

        <g fill="none" stroke="#ff4fa3" strokeWidth="4">
          <path d="M154 216a84 84 0 0 1 120 0" />
          <path d="M122 180a130 130 0 0 1 184 0" />
          <path d="M90 144a176 176 0 0 1 248 0" />
        </g>

        <g fill="#ffb45e">
          <circle cx="338" cy="408" r="6" />
          <circle cx="360" cy="432" r="4" />
          <circle cx="382" cy="456" r="3" />
          <circle cx="322" cy="436" r="3" />
          <circle cx="346" cy="464" r="5" />
        </g>

        <g fill="none" stroke="#42d9e8" strokeWidth="2">
          <rect x="32" y="34" width="132" height="26" fill="#090a17" />
        </g>
        <text
          x="48"
          y="51"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          letterSpacing="3"
          fill="#f8f5ff"
        >
          LEONIDA
        </text>
        <g fill="#c4c2dc" fontFamily="ui-monospace, monospace" fontSize="10" letterSpacing="2.5" opacity="0.86">
          <text x="32" y="712">NIGHT DRIVE / 99.7 FM</text>
          <text x="436" y="712">VICE CITY</text>
        </g>
      </g>
    </svg>
  );
}
