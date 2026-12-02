"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent as ReactPointerEvent } from "react";

export function HeroArtwork() {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Springs smooth pointer movement without adding noticeable latency.
  const x = useSpring(pointerX, { stiffness: 90, damping: 22, mass: 0.45 });
  const y = useSpring(pointerY, { stiffness: 90, damping: 22, mass: 0.45 });
  const depthX = useTransform(x, (value) => value * -0.35);
  const depthY = useTransform(y, (value) => value * -0.35);
  const rotateX = useTransform(y, (value) => value * -0.16);
  const rotateY = useTransform(x, (value) => value * 0.16);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;

    // Keep the parallax subtle so the graphic remains calm and readable.
    pointerX.set(relativeX * 12);
    pointerY.set(relativeY * 12);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="hero-art relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        className="hero-scene relative flex size-full items-center justify-center"
        style={shouldReduceMotion ? undefined : { x, y, rotateX, rotateY }}
      >
        <motion.div
          className="hero-scene-aura absolute inset-[5%] rounded-full"
          style={shouldReduceMotion ? undefined : { x: depthX, y: depthY }}
        />

        <div className="hero-scene-halo absolute inset-[12%] rounded-full" />
        <svg
          className="hero-ribbon relative z-10 size-full overflow-visible"
          viewBox="0 0 480 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbon-main" x1="104" y1="97" x2="381" y2="395" gradientUnits="userSpaceOnUse">
              <stop stopColor="#D8D2FF" />
              <stop offset=".28" stopColor="#9288FF" />
              <stop offset=".62" stopColor="#655CEB" />
              <stop offset="1" stopColor="#28285C" />
            </linearGradient>
            <linearGradient id="ribbon-cyan" x1="133" y1="125" x2="362" y2="357" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDFBFF" />
              <stop offset=".34" stopColor="#74E5F6" />
              <stop offset=".72" stopColor="#6D72EA" />
              <stop offset="1" stopColor="#393875" />
            </linearGradient>
            <linearGradient id="ribbon-violet" x1="167" y1="380" x2="323" y2="104" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B367B" />
              <stop offset=".46" stopColor="#9286FF" />
              <stop offset="1" stopColor="#D6D0FF" />
            </linearGradient>
            <linearGradient id="ribbon-highlight" x1="143" y1="120" x2="331" y2="287" gradientUnits="userSpaceOnUse">
              <stop stopColor="white" stopOpacity=".88" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ribbon-core" cx="0" cy="0" r="1" gradientTransform="matrix(49 61 -58 47 217 198)" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F4F1FF" />
              <stop offset=".32" stopColor="#B9B0FF" />
              <stop offset=".7" stopColor="#7167F8" />
              <stop offset="1" stopColor="#28254F" />
            </radialGradient>
            <filter id="ribbon-shadow" x="48" y="46" width="388" height="398" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="13" />
            </filter>
            <filter id="ribbon-glow" x="88" y="80" width="320" height="326" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          <ellipse cx="242" cy="254" rx="161" ry="91" transform="rotate(-29 242 254)" fill="#5E55D9" fillOpacity=".11" filter="url(#ribbon-shadow)" />

          {/* Interlocking glass ribbons create the sculpture's depth and silhouette. */}
          <path
            d="M119 231C125 145 207 91 282 121C352 149 382 225 342 286C307 340 234 350 184 390"
            stroke="#17163F"
            strokeWidth="56"
            strokeLinecap="round"
            opacity=".36"
          />
          <path
            d="M119 231C125 145 207 91 282 121C352 149 382 225 342 286C307 340 234 350 184 390"
            stroke="url(#ribbon-main)"
            strokeWidth="47"
            strokeLinecap="round"
          />
          <path
            d="M160 111C223 76 312 103 344 171C381 249 328 336 252 344C179 352 115 296 128 225C136 182 166 153 206 139"
            stroke="#17163F"
            strokeWidth="48"
            strokeLinecap="round"
            opacity=".4"
          />
          <path
            d="M160 111C223 76 312 103 344 171C381 249 328 336 252 344C179 352 115 296 128 225C136 182 166 153 206 139"
            stroke="url(#ribbon-cyan)"
            strokeWidth="39"
            strokeLinecap="round"
          />
          <path
            d="M175 383C119 343 111 266 158 210C204 155 282 150 328 185C368 216 374 281 340 324"
            stroke="url(#ribbon-violet)"
            strokeWidth="27"
            strokeLinecap="round"
            opacity=".94"
          />

          {/* Narrow highlights suggest polished glass catching the light. */}
          <path
            d="M144 195C151 145 195 113 244 115"
            stroke="url(#ribbon-highlight)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity=".68"
            filter="url(#ribbon-glow)"
          />
          <path
            d="M323 306C303 335 275 348 250 350"
            stroke="white"
            strokeOpacity=".52"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M149 259C151 291 175 316 202 326"
            stroke="white"
            strokeOpacity=".55"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Faceted center gives the overlapping ribbons a tangible focal point. */}
          <path d="M241 171L291 201L284 265L238 299L190 268L190 211Z" fill="url(#ribbon-core)" stroke="white" strokeOpacity=".52" strokeWidth="2" />
          <path d="M241 171L241 235L190 211Z" fill="white" fillOpacity=".26" />
          <path d="M241 235L291 201L284 265Z" fill="#D9F9FF" fillOpacity=".23" />
          <path d="M241 235L238 299L190 268L190 211Z" fill="#29245F" fillOpacity=".2" />
          <path d="M241 181L241 235L280 208" stroke="white" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
          <circle cx="207" cy="184" r="5" fill="white" fillOpacity=".8" />
          <circle cx="337" cy="143" r="4" fill="#B9F7FF" />
          <circle cx="124" cy="315" r="3" fill="#D3CEFF" />
          <circle cx="359" cy="285" r="2.5" fill="white" fillOpacity=".8" />
        </svg>

        <div className="hero-scene-shadow absolute bottom-[12%] left-1/2 h-[8%] w-[48%] -translate-x-1/2 rounded-full" />
      </motion.div>
    </div>
  );
}
