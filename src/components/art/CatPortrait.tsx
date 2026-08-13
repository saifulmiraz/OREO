/**
 * OREO's face, drawn rather than photographed.
 *
 * The brand has no photo library yet, and cheap stock cats would undo the
 * trust the rest of the page is trying to build. This portrait is original,
 * on-palette artwork sized for the hero. Replace it with real photography of
 * real customers' cats when that exists — the layout expects a square.
 *
 * The blink is the one piece of ambient motion on the site. It fires roughly
 * once every eleven seconds and is disabled under prefers-reduced-motion.
 */
export function CatPortrait({ className = "" }: { className?: string }) {
  const eyeStyle = (delay: string) => ({
    transformBox: "fill-box" as const,
    transformOrigin: "center" as const,
    animation: `oreo-blink 11s ${delay} ease-in-out infinite`,
  });

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Illustrated portrait of a black and white cat"
    >
      <defs>
        <clipPath id="oreo-bowl">
          <circle cx="200" cy="200" r="196" />
        </clipPath>
      </defs>

      <g clipPath="url(#oreo-bowl)">
        <circle cx="200" cy="200" r="196" fill="#E8DCCB" />

        {/* Ears */}
        <path d="M118 152 L104 46 L192 108 Z" fill="#171717" />
        <path d="M282 152 L296 46 L208 108 Z" fill="#171717" />
        <path d="M133 143 L126 79 L176 115 Z" fill="#F28C28" opacity="0.55" />
        <path d="M267 143 L274 79 L224 115 Z" fill="#F28C28" opacity="0.55" />

        {/* Head */}
        <ellipse cx="200" cy="216" rx="128" ry="114" fill="#171717" />

        {/* Tuxedo blaze — the marking the brand is named after */}
        <path
          d="M200 118
             C219 118 231 140 229 168
             C227 196 240 208 240 230
             C240 262 222 286 200 286
             C178 286 160 262 160 230
             C160 208 173 196 171 168
             C169 140 181 118 200 118 Z"
          fill="#F7F3EA"
        />

        {/* Cheeks */}
        <ellipse cx="152" cy="252" rx="46" ry="36" fill="#F7F3EA" opacity="0.96" />
        <ellipse cx="248" cy="252" rx="46" ry="36" fill="#F7F3EA" opacity="0.96" />

        {/* Eyes */}
        <g style={eyeStyle("0s")}>
          <ellipse cx="150" cy="204" rx="27" ry="29" fill="#F28C28" />
          <ellipse cx="150" cy="204" rx="8" ry="24" fill="#171717" />
          <circle cx="141" cy="192" r="6" fill="#FFFDF8" />
        </g>
        <g style={eyeStyle("0.09s")}>
          <ellipse cx="250" cy="204" rx="27" ry="29" fill="#F28C28" />
          <ellipse cx="250" cy="204" rx="8" ry="24" fill="#171717" />
          <circle cx="241" cy="192" r="6" fill="#FFFDF8" />
        </g>

        {/* Nose and mouth */}
        <path d="M186 250 L214 250 L200 266 Z" fill="#F28C28" />
        <path
          d="M200 266 L200 276 M200 276 C200 288 186 290 179 282 M200 276 C200 288 214 290 221 282"
          stroke="#171717"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Whiskers */}
        <g stroke="#171717" strokeWidth="3" strokeLinecap="round" opacity="0.5">
          <path d="M108 244 L44 228" />
          <path d="M108 258 L42 258" />
          <path d="M110 272 L48 288" />
          <path d="M292 244 L356 228" />
          <path d="M292 258 L358 258" />
          <path d="M290 272 L352 288" />
        </g>

        {/* Chest, cropped by the bowl */}
        <path
          d="M200 318 C258 318 306 356 322 400 L78 400 C94 356 142 318 200 318 Z"
          fill="#171717"
        />
        <path
          d="M200 330 C216 348 224 374 226 400 L174 400 C176 374 184 348 200 330 Z"
          fill="#F7F3EA"
        />
      </g>

      <circle
        cx="200"
        cy="200"
        r="195"
        fill="none"
        stroke="#171717"
        strokeOpacity="0.14"
      />
    </svg>
  );
}
