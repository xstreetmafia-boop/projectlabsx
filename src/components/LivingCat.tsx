"use client";

import { useEffect, useRef, useState } from "react";

const EYES = [
  { cx: 232, cy: 270 },
  { cx: 358, cy: 270 },
];

// An original cat: it breathes, blinks, sways its tail and watches the cursor.
export default function LivingCat() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pupilRefs = useRef<(SVGGElement | null)[]>([]);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const svg = svgRef.current;
        const matrix = svg?.getScreenCTM();
        if (!matrix) return;
        // cursor position in the SVG's own coordinates
        const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
        EYES.forEach((eye, i) => {
          const dx = at.x - eye.cx;
          const dy = at.y - eye.cy;
          const distance = Math.hypot(dx, dy) || 1;
          const reach = Math.min(distance / 12, 13);
          pupilRefs.current[i]?.setAttribute(
            "transform",
            `translate(${(dx / distance) * reach} ${(dy / distance) * reach})`,
          );
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useEffect(() => {
    if (!happy) return;
    const timer = window.setTimeout(() => setHappy(false), 1600);
    return () => window.clearTimeout(timer);
  }, [happy]);

  return (
    <button
      type="button"
      onClick={() => setHappy(true)}
      aria-label="Pet the cat"
      className="block w-full cursor-pointer"
    >
      <svg ref={svgRef} viewBox="0 0 640 420" className="h-auto w-full" aria-hidden="true">
        <defs>
          {/* roughens the edges so the black shapes read as fur */}
          <filter id="catFur" filterUnits="userSpaceOnUse" x="0" y="0" width="640" height="420">
            <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" />
          </filter>
          <radialGradient id="catCoat" cx="42%" cy="28%" r="75%">
            <stop offset="0%" stopColor="#2c2a31" />
            <stop offset="100%" stopColor="#0b0a0d" />
          </radialGradient>
          <radialGradient id="catIris" cx="50%" cy="65%" r="60%">
            <stop offset="0%" stopColor="#ffe066" />
            <stop offset="100%" stopColor="#f0a500" />
          </radialGradient>
        </defs>

        <ellipse cx="330" cy="382" rx="270" ry="14" fill="#7c3aed" opacity="0.25" />

        <g className="cat-tail" filter="url(#catFur)">
          <path
            d="M470,350 C570,370 610,300 572,240 C558,216 566,190 590,186"
            fill="none"
            stroke="#121115"
            strokeWidth="46"
            strokeLinecap="round"
          />
        </g>

        <g className="cat-breathe" filter="url(#catFur)">
          <path
            d="M170,372 C150,250 260,180 370,188 C490,196 540,290 522,372 Z"
            fill="url(#catCoat)"
          />
        </g>

        <g filter="url(#catFur)" fill="url(#catCoat)">
          <path className="cat-ear" d="M184,232 C170,170 174,120 190,100 C222,112 258,150 270,190 Z" />
          <path d="M320,190 C334,150 370,112 402,100 C418,122 420,172 408,232 Z" />
          <ellipse cx="296" cy="278" rx="132" ry="100" />
        </g>
        <path className="cat-ear" d="M199,196 C192,164 192,142 197,128 C216,140 236,162 243,180 Z" fill="#e79aa0" />
        <path d="M349,180 C357,162 376,140 395,128 C400,142 400,166 393,196 Z" fill="#e79aa0" />

        {EYES.map((eye, i) =>
          happy ? (
            <path
              key={eye.cx}
              d={`M${eye.cx - 30},${eye.cy + 6} q30,-34 60,0`}
              fill="none"
              stroke="#f5b915"
              strokeWidth="8"
              strokeLinecap="round"
            />
          ) : (
            <g key={eye.cx} className="cat-blink">
              <circle cx={eye.cx} cy={eye.cy} r="34" fill="url(#catIris)" />
              <g
                ref={(node) => {
                  pupilRefs.current[i] = node;
                }}
              >
                <ellipse cx={eye.cx} cy={eye.cy} rx="17" ry="21" fill="#0b0a0d" />
                <circle cx={eye.cx + 7} cy={eye.cy - 9} r="6" fill="#ffffff" />
              </g>
            </g>
          ),
        )}

        <path d="M287,310 h18 l-9,9 Z" fill="#e79aa0" />
        <path d="M296,319 q-8,11 -18,4 M296,319 q8,11 18,4" fill="none" stroke="#6b6670" strokeWidth="2" />
        <g stroke="#8a858f" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M212,312 q-50,-4 -92,8 M214,324 q-46,6 -80,26" />
          <path d="M380,312 q50,-4 92,8 M378,324 q46,6 80,26" />
        </g>

        <g filter="url(#catFur)" fill="url(#catCoat)">
          <ellipse cx="208" cy="362" rx="56" ry="24" />
          <ellipse cx="386" cy="362" rx="56" ry="24" />
        </g>

        {happy && (
          <text className="cat-heart" x="438" y="150" fontSize="44" fill="#f4727f">
            ♥
          </text>
        )}
      </svg>
    </button>
  );
}
