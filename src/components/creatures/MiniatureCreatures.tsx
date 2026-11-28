import { useId } from 'react';

interface CreatureProps {
  className?: string;
}

interface DragonProps extends CreatureProps {
  breath?: boolean;
  flip?: boolean;
}

/** Original armored knight with broadsword and heater shield. */
export function MiniKnight({ className = '' }: CreatureProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const cloakId = `knight-cloak-${uid}`;
  const armorId = `knight-armor-${uid}`;
  const bladeId = `knight-blade-${uid}`;

  return (
    <svg viewBox="0 0 80 112" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={cloakId} x1="38" y1="40" x2="38" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1D26" />
          <stop offset="55%" stopColor="#111319" />
          <stop offset="100%" stopColor="#090A0E" />
        </linearGradient>
        <linearGradient id={armorId} x1="24" y1="14" x2="54" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2E3C" />
          <stop offset="50%" stopColor="#1B1E28" />
          <stop offset="100%" stopColor="#101218" />
        </linearGradient>
        <linearGradient id={bladeId} x1="51" y1="55" x2="74" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8E96A4" />
          <stop offset="50%" stopColor="#D2D6DF" />
          <stop offset="100%" stopColor="#F0ECE2" />
        </linearGradient>
      </defs>

      <g className="knight-sway">
        {/* Flowing tattered mantle/cloak behind armor */}
        <path
          d="M23 43 C15 55 12 76 11 102 L26 98 L38 104 L50 98 L65 102 C64 76 60 55 52 43 Z"
          fill={`url(#${cloakId})`}
          stroke="#8D7547"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />

        {/* Lower battle skirt / armored tassets */}
        <path
          d="M26 63 L50 63 L53 86 L38 89 L23 86 Z"
          fill={`url(#${cloakId})`}
          stroke="#A88E5B"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M38 65 V88" stroke="#8D7547" strokeOpacity="0.6" strokeWidth="0.9" />

        {/* Cuirass chest armor & waist belt */}
        <path
          d="M25 40 H51 L49 63 H27 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path d="M38 41 V61" stroke="#8D7547" strokeOpacity="0.7" strokeWidth="1" />
        <path d="M26 62 H50" stroke="#7D252B" strokeWidth="2.4" />
        <path d="M38 59.5 L41 62 L38 64.5 L35 62 Z" fill="#C6A15B" />

        {/* Layered steel pauldrons bridging torso & cloak cleanly */}
        <path
          d="M17 44 C19 39 24 38 29 40 L28 51 C23 52 19 50 17 44 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M59 44 C57 39 52 38 47 40 L48 51 C53 52 57 50 59 44 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Connected neck gorget / collar — zero gap above cuirass */}
        <path
          d="M29 33 H47 L51 42 C44 45 32 45 25 42 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Billowing crimson & gold helm plume */}
        <path
          d="M38 14 C31 9 23 11 20 19 C25 18 28 21 31 23 C33 19 35 16 38 14 Z"
          fill="#7D252B"
          stroke="#C6A15B"
          strokeWidth="0.95"
          strokeLinejoin="round"
        />

        {/* Sculpted pointed sallet / barbute helm */}
        <path
          d="M29 22 C29 16 34 14 38 14 C42 14 47 16 47 22 L46 34 L38 36 L30 34 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M38 14 V35" stroke="#8D7547" strokeOpacity="0.65" strokeWidth="0.9" />
        <path d="M31.5 24 H44.5" stroke="#C46A35" strokeWidth="1.8" strokeLinecap="round" />

        {/* Beveled heater shield with geometric diamond crest */}
        <path
          d="M11 49 H28 V68 L19.5 79 L11 68 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M19.5 56 L23.5 62 L19.5 68 L15.5 62 Z" stroke="#C6A15B" strokeWidth="1" />

        {/* Forged tapered broadsword & armored gauntlet */}
        <g className="knight-sword">
          <path d="M51 54 L70 18 L75 13 L73 20 L54 56 Z" fill={`url(#${bladeId})`} stroke="#C6A15B" strokeWidth="0.7" strokeLinejoin="round" />
          <path d="M54 52 L71 19" stroke="#1A1D26" strokeOpacity="0.45" strokeWidth="0.7" />
          <path d="M47 52 L53 55 L59 58" stroke="#C6A15B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M53 55 L49 62" stroke="#8D7547" strokeWidth="2" strokeLinecap="round" />
          <circle cx="48.5" cy="63" r="1.8" fill="#C6A15B" />
        </g>
        <circle cx="53" cy="54" r="3" fill="#20232D" stroke="#C6A15B" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Halberd-bearing watchman with connected helm, tower shield, and forged poleaxe. */
export function MiniGuard({ className = '' }: CreatureProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const armorId = `guard-armor-${uid}`;
  const steelId = `guard-steel-${uid}`;

  return (
    <svg viewBox="0 0 80 112" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={armorId} x1="22" y1="16" x2="54" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#282C3A" />
          <stop offset="55%" stopColor="#171A22" />
          <stop offset="100%" stopColor="#0C0E13" />
        </linearGradient>
        <linearGradient id={steelId} x1="58" y1="6" x2="72" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6E2D8" />
          <stop offset="100%" stopColor="#8E96A4" />
        </linearGradient>
      </defs>

      <g className="knight-sway">
        {/* Watch cloak */}
        <path
          d="M23 44 C17 58 14 78 14 102 H60 C60 78 57 58 51 44 Z"
          fill={`url(#${armorId})`}
          stroke="#8D7547"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />

        {/* Cuirass & mail skirt */}
        <path
          d="M26 42 H49 L52 84 L37.5 87 L23 84 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d="M26 63 H49" stroke="#8D7547" strokeWidth="2" />

        {/* Shoulder pauldrons & connected gorget collar */}
        <path
          d="M19 45 C21 40 25 39 30 41 L29 50 C24 51 21 49 19 45 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.05"
        />
        <path
          d="M56 45 C54 40 50 39 45 41 L46 50 C51 51 54 49 56 45 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.05"
        />
        <path
          d="M29 34 H46 L50 42 C43 44 32 44 25 42 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Kettle helm & faceguard cleanly seated on gorget */}
        <g className="guard-head">
          <path
            d="M31 20 C31 15 44 15 44 20 V34 L37.5 36 L31 34 Z"
            fill={`url(#${armorId})`}
            stroke="#C6A15B"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path d="M25 22 H50 L47 18 H28 Z" fill="#20232D" stroke="#C6A15B" strokeWidth="1" strokeLinejoin="round" />
          <path d="M33 17 L35 12 H40 L42 17 Z" fill="#7D252B" stroke="#C6A15B" strokeWidth="0.8" />
          <path d="M33 26 H42" stroke="#C46A35" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Upright halberd poleaxe held in armored hand */}
        <path d="M58 14 V99" stroke="#8D7547" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M58 5 L61 15 H55 Z" fill={`url(#${steelId})`} stroke="#C6A15B" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M58 15 C64 15 69 14 71 12 C69 19 69 24 70 29 C65 26 62 25 58 25 Z" fill={`url(#${steelId})`} stroke="#C6A15B" strokeWidth="0.9" strokeLinejoin="round" />
        <path d="M58 18 L52 17 L58 21 Z" fill="#AEB4C0" stroke="#8D7547" strokeWidth="0.7" />
        <circle cx="58" cy="56" r="2.8" fill="#20232D" stroke="#C6A15B" strokeWidth="1" />

        {/* Tall tower kite shield */}
        <path
          d="M14 52 H27 V76 L20.5 86 L14 76 Z"
          fill={`url(#${armorId})`}
          stroke="#C6A15B"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path d="M20.5 58 V77" stroke="#8D7547" strokeOpacity="0.75" strokeWidth="1" />
      </g>
    </svg>
  );
}

/** Perched heraldic wyrm with anatomical jointed wings and optional flame breath. */
export function MiniDragon({ className = '', breath = false, flip = false }: DragonProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const wingFarId = `dragon-wing-far-${uid}`;
  const wingNearId = `dragon-wing-near-${uid}`;
  const bodyId = `dragon-body-${uid}`;
  const fireId = `dragon-fire-${uid}`;

  return (
    <svg
      viewBox="0 0 180 112"
      className={`${flip ? '-scale-x-100' : ''} ${className}`.trim()}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={wingFarId} x1="88" y1="16" x2="40" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262834" />
          <stop offset="55%" stopColor="#14161D" />
          <stop offset="100%" stopColor="#0B0C10" />
        </linearGradient>
        <linearGradient id={wingNearId} x1="16" y1="10" x2="86" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2D3A" />
          <stop offset="48%" stopColor="#191B24" />
          <stop offset="100%" stopColor="#0E1016" />
        </linearGradient>
        <linearGradient id={bodyId} x1="138" y1="32" x2="26" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2D3B" />
          <stop offset="45%" stopColor="#1A1D26" />
          <stop offset="100%" stopColor="#0E1016" />
        </linearGradient>
        <linearGradient id={fireId} x1="142" y1="39" x2="179" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4C77B" />
          <stop offset="35%" stopColor="#E5954A" />
          <stop offset="72%" stopColor="#C46A35" />
          <stop offset="100%" stopColor="#7D252B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Far wing behind torso */}
      <g className="dragon-wing-far">
        <path
          d="M88 52 C80 34 68 21 48 16 L60 33 L42 30 C48 41 62 47 76 52 Z"
          fill={`url(#${wingFarId})`}
          stroke="#8D7547"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path d="M88 52 C78 36 67 24 48 16" stroke="#A88E5B" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M74 34 L50 31" stroke="#8D7547" strokeOpacity="0.6" strokeWidth="0.8" />
      </g>

      {/* Main serpentine body, neck, horned head, talons & barbed tail */}
      <g className="dragon-body">
        {/* Tail sweep + terminal spade barb */}
        <path
          d="M66 68 C50 82 32 85 18 76 C12 72 10 64 14 58 C17 64 21 70 29 72 C41 75 53 69 65 59 Z"
          fill={`url(#${bodyId})`}
          stroke="#C6A15B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d="M14 58 L7 50 L19 54 L16 63 Z" fill="#20232D" stroke="#C6A15B" strokeWidth="1.05" strokeLinejoin="round" />

        {/* Torso & arched neck */}
        <path
          d="M63 63 C72 52 84 49 95 54 C105 46 113 38 123 34 C128 33 137 33 144 36 L140 39 L129 39 L142 42 C136 44 128 44 121 43 C114 50 107 62 96 71 C85 78 71 76 63 63 Z"
          fill={`url(#${bodyId})`}
          stroke="#C6A15B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Swept crown horns & dorsal ridge */}
        <path d="M123 34 C117 25 109 21 101 20 C108 25 113 29 118 35" fill="#20232D" stroke="#C6A15B" strokeWidth="1.05" strokeLinejoin="round" />
        <path d="M119 36 C113 30 107 28 101 28" stroke="#8D7547" strokeWidth="0.95" strokeLinecap="round" />
        <path d="M112 42 L109 37 L105 45 L100 41 L97 49 L91 46 L88 53" stroke="#8D7547" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" />

        {/* Belly/throat armor segmentation */}
        <path d="M118 45 C113 52 106 62 96 70" stroke="#8D7547" strokeOpacity="0.65" strokeWidth="0.9" />
        <path d="M112 49 L117 51 M106 56 L112 58 M99 63 L105 65" stroke="#8D7547" strokeOpacity="0.55" strokeWidth="0.85" strokeLinecap="round" />

        {/* Glowing wyrm eye & nostril accent */}
        <path d="M129 35.5 L135 34.8 L132 37.3 Z" fill="#E5954A" />
        <circle cx="141.5" cy="36.2" r="0.7" fill="#C6A15B" />

        {/* Compact folded talons */}
        <path d="M90 73 L93 82 M93 82 L98 85 M93 82 L92 87 M93 82 L88 85" stroke="#C6A15B" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M69 72 L65 81 M65 81 L69 86 M65 81 L62 86 M65 81 L59 83" stroke="#8D7547" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Near sculpted bat/wyrm wing */}
      <g className="dragon-wing-near">
        <path
          d="M84 54 C76 38 68 28 58 22 C44 13 28 9 14 12 Q24 25 22 40 Q35 37 40 50 Q53 46 60 57 Q72 52 84 54 Z"
          fill={`url(#${wingNearId})`}
          stroke="#C6A15B"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Wing bone leading edge + wrist spur */}
        <path d="M84 54 C74 39 67 29 58 22 C44 13 28 9 14 12" stroke="#D7B776" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M58 22 L59 16" stroke="#C6A15B" strokeWidth="1.15" strokeLinecap="round" />
        {/* Structural wing finger ribs */}
        <path d="M58 22 L22 40 M58 22 L40 50 M58 22 L60 57" stroke="#8D7547" strokeOpacity="0.72" strokeWidth="0.9" strokeLinecap="round" />
      </g>

      {/* Anchored layered flame plume erupting directly from open jaw */}
      {breath && (
        <g className="dragon-fire">
          <path
            d="M142 39 C150 34 159 35 170 33 C164 38 175 39 179 40 C168 44 160 44 152 46 C156 43 148 42 142 41 Z"
            fill={`url(#${fireId})`}
          />
          <path
            d="M142 39.5 C148 37.5 155 38 163 38.5 C156 41 149 41.5 142 40.5 Z"
            fill="#F4D38C"
            fillOpacity="0.92"
          />
          <circle cx="169" cy="35" r="1.1" fill="#E5954A" />
          <circle cx="174" cy="42.5" r="0.9" fill="#C6A15B" />
        </g>
      )}
    </svg>
  );
}

/** Sleek soaring storm raven matching the obsidian and antique-gold crest palette. */
export function MiniRaven({ className = '' }: CreatureProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const bodyGradId = `raven-body-${uid}`;
  const wingGradId = `raven-wing-${uid}`;

  return (
    <svg viewBox="0 0 64 36" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={bodyGradId} x1="56" y1="16" x2="8" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#262A36" />
          <stop offset="55%" stopColor="#171A22" />
          <stop offset="100%" stopColor="#0D0F14" />
        </linearGradient>
        <linearGradient id={wingGradId} x1="12" y1="4" x2="36" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A2D3B" />
          <stop offset="65%" stopColor="#181A23" />
          <stop offset="100%" stopColor="#0E1016" />
        </linearGradient>
      </defs>

      {/* Far background wing */}
      <g className="raven-wing-far">
        <path
          d="M36 17 C31 11 26 7 18 5 L23 11 L20 12 L28 17 Z"
          fill="#12141B"
          stroke="#8D7547"
          strokeOpacity="0.65"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </g>

      {/* Streamlined raven torso, head, sharp beak & fanned tail feathers */}
      <path
        d="M19 20 L8 16 L11 19.5 L7 22 L12 22 L9 24.5 L21 22 C28 24 37 24 44 21 C48 20 51 19 53 18.5 L59 17.5 L53 16 C50 14.5 46 14.5 43 16.5 C36 16.5 27 17.5 19 20 Z"
        fill={`url(#${bodyGradId})`}
        stroke="#A88E5B"
        strokeOpacity="0.85"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Forewing shoulder & primary feather sweep */}
      <g className="raven-wing">
        <path
          d="M37 18 C32 10 24 4 11 3 L16 8.5 L12 10 L19 13 L16 14.5 L27 18 Z"
          fill={`url(#${wingGradId})`}
          stroke="#C6A15B"
          strokeOpacity="0.88"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path d="M36 17.5 C29 10.5 22 6 11 3" stroke="#D7B776" strokeOpacity="0.85" strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Subtle gold eye accent */}
      <circle cx="51" cy="16.8" r="0.75" fill="#C6A15B" />
    </svg>
  );
}

export function FlyingRaven({ className = '', late = false }: CreatureProps & { late?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`raven-flight pointer-events-none ${late ? 'raven-flight-late' : ''} ${className}`}
    >
      <MiniRaven className={late ? 'h-6 w-10 opacity-55 sm:h-7 sm:w-12' : 'h-7 w-12 opacity-75 sm:h-8 sm:w-14'} />
    </div>
  );
}
