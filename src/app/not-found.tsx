"use client";

import { ArrowRight, Home, Utensils } from "lucide-react";

const KEYFRAMES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');

  @keyframes cc-float {
    0%, 100% { transform: translateY(0)     scale(1);    }
    50%       { transform: translateY(-18px) scale(1.04); }
  }
  @keyframes cc-bounce {
    0%, 100% { transform: translateX(-50%) translateY(0);     }
    50%       { transform: translateX(-50%) translateY(-12px); }
  }
  @keyframes cc-twinkle {
    0%, 100% { opacity: 0.15; transform: scale(0.8); }
    50%       { opacity: 0.50; transform: scale(1.2); }
  }
  @keyframes cc-pulse {
    0%, 100% { opacity: 1;   transform: scale(1);   }
    50%       { opacity: 0.4; transform: scale(0.7); }
  }

  .cc-anim-float   { animation: cc-float   6s   ease-in-out infinite; }
  .cc-anim-bounce  { animation: cc-bounce  3s   ease-in-out infinite; }
  .cc-anim-twinkle { animation: cc-twinkle 4s   ease-in-out infinite; }
  .cc-anim-pulse   { animation: cc-pulse   1.8s ease-in-out infinite; }

  /* Fluid type */
  .cc-ghost    { font-size: clamp(72px,  22vw, 240px); }
  .cc-heading  { font-size: clamp(32px,   6vw,  62px); }
  .cc-body     { font-size: clamp(13px, 1.6vw,  16px); }
  .cc-discover { font-size: clamp(16px, 3.2vw,  32px); }

  /* Chef Figurine: fluid width + anchored to bottom-center */
  .cc-fig-wrap {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: clamp(120px, 22vw, 220px);
    transform: translateX(-50%);
    pointer-events: none;
    z-index: 5;
    animation: cc-bounce 3s ease-in-out infinite;
  }

  /* Content block */
  .cc-content {
    position: relative;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    width: 100%;
    padding: 0 1.25rem;
    margin-bottom: clamp(120px, 24vw, 220px);
  }

  /* Glow Drop-shadow */
  .cc-fig-shadow { filter: drop-shadow(0 8px 30px rgba(244,132,95,0.35)); }

  /* Button hover states */
  .cc-btn-primary:hover { background-color: #f69778 !important; }
  .cc-btn-ghost:hover   {
    background-color: rgba(255,255,255,0.09) !important;
    border-color:     rgba(255,255,255,0.50) !important;
    color: #ffffff !important;
  }
  .cc-discover-a:hover { opacity: 1 !important; }

  /* Prevent heading line-breaks from shattering on narrow screens */
  .cc-heading { white-space: normal; word-break: keep-all; hyphens: none; }
`;

const C = {
  bg:         "#132E27",
  coral:      "#F4845F",
  coralLight: "#F79B7F",
  coralDark:  "#E06040",
  greenLight: "#81C784",
  gold:       "#FFC107",
  skin:       "#FFDAC1",
  white:      "#FFFFFF",
} as const;

const CIRCLES = [
  { bg: C.coral,      size: 340, top: "-80px",   left: "-60px",  delay: "0s"  },
  { bg: C.greenLight, size: 260, bottom: "-60px", right: "-40px", delay: "-2s" },
  { bg: C.gold,       size: 180, top: "25%",     right: "8%",    delay: "-4s" },
  { bg: C.coralLight, size: 120, bottom: "20%",  left: "5%",     delay: "-1s" },
] as const;

const DOTS = [
  { size: 8, bg: C.coral,      top: "18%", left: "20%", delay: "0s"    },
  { size: 5, bg: C.gold,       top: "28%", left: "75%", delay: "-1.5s" },
  { size: 7, bg: C.greenLight, top: "52%", left: "12%", delay: "-0.8s" },
  { size: 6, bg: C.coralLight, top: "68%", left: "82%", delay: "-2.5s" },
  { size: 4, bg: C.white,      top: "12%", left: "62%", delay: "-3s"   },
  { size: 6, bg: C.gold,       top: "76%", left: "35%", delay: "-1s"   },
] as const;

function ChefFigurineSVG() {
  return (
    <svg
      className="w-full h-auto cc-fig-shadow"
      viewBox="0 0 200 320"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="cc-headGrad" cx="50%" cy="40%" r="52%">
          <stop offset="0%"   stopColor={C.skin}  />
          <stop offset="100%" stopColor="#f3b893" />
        </radialGradient>
        <radialGradient id="cc-bodyGrad" cx="50%" cy="30%" r="60%">
          <stop offset="0%"   stopColor={C.coralLight} />
          <stop offset="100%" stopColor={C.coralDark}  />
        </radialGradient>
        <radialGradient id="cc-shad" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.35)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.00)" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="100" cy="314" rx="55" ry="8" fill="url(#cc-shad)" />

      {/* Legs & Shoes */}
      <rect x="76"  y="250" width="18" height="52" rx="9" fill="#1e1e1e" />
      <rect x="106" y="250" width="18" height="52" rx="9" fill="#1e1e1e" />
      <rect x="70"  y="294" width="28" height="14" rx="7" fill={C.white} />
      <rect x="102" y="294" width="28" height="14" rx="7" fill={C.white} />

      {/* Chef Jacket Body */}
      <rect x="60" y="155" width="80" height="105" rx="20" fill="url(#cc-bodyGrad)" />

      {/* Double-breasted buttons */}
      <circle cx="85" cy="180" r="3.5" fill={C.white} opacity="0.9" />
      <circle cx="115" cy="180" r="3.5" fill={C.white} opacity="0.9" />
      <circle cx="85" cy="205" r="3.5" fill={C.white} opacity="0.9" />
      <circle cx="115" cy="205" r="3.5" fill={C.white} opacity="0.9" />

      {/* 404 Badge on apron/coat */}
      <rect x="75" y="222" width="50" height="22" rx="6" fill={C.bg} opacity="0.5" />
      <text
        x="100" y="237"
        fontFamily="'Inter', sans-serif"
        fontWeight="700"
        fontSize="12"
        textAnchor="middle"
        fill={C.white}
      >
        404
      </text>

      {/* Arms */}
      <rect x="34"  y="160" width="26" height="68" rx="13" fill={C.coral} />
      <rect x="140" y="160" width="26" height="68" rx="13" fill={C.coral} />
      
      {/* Wooden Spoon (Left hand) */}
      <path d="M 38 230 L 32 280" stroke="#a66e38" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="30" cy="284" rx="7" ry="10" fill="#a66e38" />

      {/* Hands */}
      <circle cx="47"  cy="222" r="10" fill={C.skin} />
      <circle cx="153" cy="222" r="10" fill={C.skin} />

      {/* Head */}
      <ellipse cx="100" cy="145" rx="44" ry="46" fill="url(#cc-headGrad)" />

      {/* Eyes (Sad / Confused X_X or O_O) */}
      <circle cx="84"  cy="142" r="6.5" fill="#ffffff" />
      <circle cx="116" cy="142" r="6.5" fill="#ffffff" />
      <circle cx="84"  cy="142" r="3"   fill={C.bg} />
      <circle cx="116" cy="142" r="3"   fill={C.bg} />

      {/* Mouth (Surprised/Confused) */}
      <ellipse cx="100" cy="162" rx="5" ry="7" fill="#662211" />

      {/* Blush */}
      <ellipse cx="76"  cy="152" rx="6" ry="3.5" fill={C.coral} opacity="0.4" />
      <ellipse cx="124" cy="152" rx="6" ry="3.5" fill={C.coral} opacity="0.4" />

      {/* Toque Blanche (Chef Hat) */}
      <path
        d="M 68 112 
           C 60 90,  70 65,  85 70 
           C 90 50,  110 50, 115 70 
           C 130 65, 140 90, 132 112 Z"
        fill={C.white}
      />
      <rect x="72" y="108" width="56" height="12" rx="3" fill="#eeeeee" />
    </svg>
  );
}

export default function NotFound404() {
  return (
    <>
      <style>{KEYFRAMES}</style>

      <div
        role="main"
        className="relative w-full h-screen min-h-[550px] overflow-hidden flex items-center justify-center"
        style={{ backgroundColor: C.bg, fontFamily: "'Inter', sans-serif" }}
      >
        {/* Ambient Circles */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {CIRCLES.map((c, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-[0.12] cc-anim-float"
              style={{
                width:  c.size,
                height: c.size,
                backgroundColor: c.bg,
                top:    "top"    in c ? c.top    : undefined,
                bottom: "bottom" in c ? c.bottom : undefined,
                left:   "left"   in c ? c.left   : undefined,
                right:  "right"  in c ? c.right  : undefined,
                animationDelay: c.delay,
              }}
            />
          ))}
        </div>

        {/* Floating Sparkle/Ingredient Dots */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {DOTS.map((d, i) => (
            <div
              key={i}
              className="absolute rounded-full cc-anim-twinkle"
              style={{
                width:  d.size,
                height: d.size,
                backgroundColor: d.bg,
                top:  d.top,
                left: d.left,
                animationDelay: d.delay,
              }}
            />
          ))}
        </div>

        {/* Ghost "404" Background */}
        <div
          aria-hidden="true"
          className="cc-ghost absolute inset-0 flex items-center justify-center font-black text-white opacity-[0.03] leading-none tracking-[-0.03em] select-none pointer-events-none whitespace-nowrap"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          404
        </div>

        {/* Brand Header Label — Top Left */}
        <span
          aria-label="CookConnect+"
          className="absolute top-5 left-5 sm:top-6 sm:left-8 z-[60] text-[12px] sm:text-[14px] font-bold tracking-[0.15em] text-white opacity-80"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          CookConnect<span style={{ color: C.coral }}>+</span>
        </span>

        {/* ── Main Content Block ── */}
        <div className="cc-content">
          {/* Status Badge */}
          <div
            role="status"
            className="inline-flex items-center gap-[6px] rounded-full px-3.5 py-1 mb-3 sm:mb-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] border"
            style={{
              backgroundColor: "rgba(244,132,95,0.15)",
              borderColor:     "rgba(244,132,95,0.35)",
              color: C.coral,
            }}
          >
            <span
              aria-hidden="true"
              className="w-[6px] h-[6px] rounded-full cc-anim-pulse flex-shrink-0"
              style={{ backgroundColor: C.coral }}
            />
            Recipe Not Found
          </div>

          {/* Heading */}
          <h1
            className="cc-heading font-bold text-white leading-[1.1] tracking-[-0.01em] mb-2 sm:mb-3 max-w-[20ch]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Recipe Overcooked or <span style={{ color: C.coral }}>Missing!</span>
          </h1>

          {/* Subtitle / Description */}
          <p
            className="cc-body leading-relaxed max-w-xs sm:max-w-md mb-6 sm:mb-8"
            style={{ color: "rgba(255,255,255,0.65)" }}
          >
            Looks like our chef misplaced this recipe or the URL was burnt.
            Let’s get you back to discovering delicious meals!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => (window.location.href = "/")}
              aria-label="Go to Homepage"
              className="cc-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-white border-0 cursor-pointer transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 w-full sm:w-auto justify-center shadow-lg"
              style={{ backgroundColor: C.coral }}
            >
              <Home size={15} strokeWidth={2.2} aria-hidden="true" />
              Back to Home
            </button>

            <button
              onClick={() => (window.location.href = "/explore")}
              aria-label="Explore Recipes"
              className="cc-btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-[11px] text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] bg-transparent cursor-pointer border transition-all duration-150 ease-out hover:scale-[1.04] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 w-full sm:w-auto justify-center"
              style={{
                color:       "rgba(255,255,255,0.75)",
                borderColor: "rgba(255,255,255,0.25)",
              }}
            >
              <Utensils size={15} strokeWidth={2.2} aria-hidden="true" />
              Explore Recipes
            </button>
          </div>
        </div>

        {/* Culinary Chef Figurine — Bottom Center */}
        <div className="cc-fig-wrap" aria-hidden="true">
          <ChefFigurineSVG />
        </div>

        {/* Discover Community Link — Bottom Right */}
        <a
          href="/community"
          aria-label="Join our cooking community"
          className="cc-discover cc-discover-a absolute bottom-4 right-5 sm:bottom-6 sm:right-8 z-[60] inline-flex items-center gap-[6px] font-bold text-white tracking-[-0.01em] leading-none no-underline opacity-80 cursor-pointer transition-all duration-200 ease-out hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:rounded"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Join Community
          <ArrowRight
            className="w-4 h-4 sm:w-5 sm:h-5"
            strokeWidth={2.25}
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}