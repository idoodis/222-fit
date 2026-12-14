"use client";

import { useEffect, useRef } from "react";
import { HOLIDAY_CONFIG } from "@/lib/holiday";
import styles from "./holiday.module.css";

const SESSION_KEY = "holiday-santa-flown";
/** Add ?santa=1 to any URL to make Santa fly again (handy for previewing). */
const REPLAY_PARAM = "santa";

function alreadyFlown() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markFlown() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Storage blocked (private mode etc.): Santa may fly again, which is fine.
  }
}

/** Flies across the screen once per browser session. */
export function SantaSleigh() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const replay =
      new URLSearchParams(window.location.search).get(REPLAY_PARAM) === "1";
    if (alreadyFlown() && !replay) return;

    const timer = window.setTimeout(() => {
      if (!ref.current) return;
      markFlown();
      ref.current.dataset.fly = "true";
    }, HOLIDAY_CONFIG.santaDelayMs);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className={styles.santa}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) delete e.currentTarget.dataset.fly;
      }}
    >
      <div className={styles.bob}>
        <SleighArt />
      </div>
    </div>
  );
}

const GOLD = "#b8a36a";
const DEER = "#9a6a3a";
const DEER_DARK = "#6e4824";

function Reindeer({ x, y, lead }: { x: number; y: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* back legs, stretched behind */}
      <path d="M-14 5 L-30 11 M-19 3 L-34 4" stroke={DEER_DARK} strokeWidth="4" strokeLinecap="round" />
      {/* front legs, reaching forward */}
      <path d="M14 5 L27 13 L31 11 M10 7 L22 17" stroke={DEER_DARK} strokeWidth="4" strokeLinecap="round" fill="none" />
      {/* tail */}
      <ellipse cx="-24" cy="-5" rx="4" ry="3" fill="#e9dcc4" />
      {/* body */}
      <ellipse cx="0" cy="0" rx="24" ry="10" fill={DEER} />
      {/* neck + head */}
      <path d="M12 -6 L23 -24 L32 -21 L21 -1 Z" fill={DEER} />
      <ellipse cx="32" cy="-24" rx="9" ry="6.5" fill={DEER} />
      <ellipse cx="40" cy="-22" rx="6" ry="4.5" fill={DEER} />
      <ellipse cx="25" cy="-30" rx="2.5" ry="4.5" fill={DEER_DARK} transform="rotate(-30 25 -30)" />
      {/* antlers */}
      <path
        d="M27 -29 C24 -38 20 -42 15 -46 M22 -38 L16 -37 M31 -30 C32 -39 35 -44 39 -49 M34 -41 L40 -40"
        stroke={GOLD}
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="35" cy="-26" r="1.4" fill="#1a1a1a" />
      <circle cx="45.5" cy="-22" r={lead ? 3.2 : 2.4} fill={lead ? "#ff3b30" : "#2a1a10"} />
      {lead && <circle cx="45.5" cy="-22" r="7" fill="#ff3b30" opacity="0.25" />}
      {/* harness + bell */}
      <path d="M8 -9.5 L8 9.5" stroke="#b3261e" strokeWidth="3.5" />
      <circle cx="8" cy="11" r="2.6" fill={GOLD} />
    </g>
  );
}

function SleighArt() {
  return (
    <svg viewBox="-70 0 460 116" className={styles.sleighSvg}>
      {/* sparkle trail */}
      <g fill={GOLD}>
        <circle className={styles.twinkle} cx="-62" cy="100" r="1.6" />
        <circle className={styles.twinkle} cx="-48" cy="92" r="2.2" style={{ animationDelay: "0.2s" }} />
        <circle className={styles.twinkle} cx="-34" cy="104" r="1.4" style={{ animationDelay: "0.45s" }} />
        <circle className={styles.twinkle} cx="-22" cy="95" r="2" style={{ animationDelay: "0.1s" }} />
        <circle className={styles.twinkle} cx="-10" cy="103" r="1.6" style={{ animationDelay: "0.35s" }} />
        <circle className={styles.twinkle} cx="-4" cy="90" r="1.2" style={{ animationDelay: "0.6s" }} />
      </g>

      {/* reins */}
      <polyline points="124,70 183,61 258,57 338,53" stroke={GOLD} strokeWidth="1.5" fill="none" />

      <Reindeer x={175} y={70} />
      <Reindeer x={250} y={66} />
      <Reindeer x={330} y={62} lead />

      {/* toy sack */}
      <ellipse cx="38" cy="50" rx="18" ry="20" fill="#6b4423" />
      <path d="M30 32 Q38 26 46 32" stroke={GOLD} strokeWidth="2.5" fill="none" />

      {/* sleigh back panel */}
      <path d="M12 38 Q6 40 10 50 L18 90 L32 90 L26 44 Q24 36 12 38 Z" fill="#8e1c16" />

      {/* Santa */}
      <ellipse cx="72" cy="58" rx="20" ry="22" fill="#c62828" />
      <path d="M86 52 L100 34" stroke="#c62828" strokeWidth="8" strokeLinecap="round" />
      <circle cx="101" cy="31" r="4.5" fill="#1b5e20" />
      <circle cx="78" cy="31" r="10" fill="#f2c9a0" />
      <path d="M67 32 Q68 50 78 52 Q89 50 90 32 Q84 38 78 37 Q72 38 67 32 Z" fill="#ffffff" />
      <circle cx="81" cy="29" r="1.3" fill="#1a1a1a" />
      <path d="M67 25 Q74 8 93 13 Q86 18 87 24 Z" fill="#c62828" />
      <circle cx="94" cy="13" r="3.8" fill="#ffffff" />
      <ellipse cx="77" cy="25" rx="12" ry="3.6" fill="#ffffff" />

      {/* sleigh body */}
      <path d="M18 62 L120 62 Q128 62 126 72 Q120 92 96 92 L38 92 Q20 92 18 78 Z" fill="#b3261e" />
      <path d="M18 62 L122 62" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      <path d="M48 77 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" stroke={GOLD} strokeWidth="2" fill="none" />

      {/* runners */}
      <path d="M30 92 L28 106 M104 92 L106 106" stroke={GOLD} strokeWidth="3" />
      <path
        d="M6 102 Q4 108 12 108 L122 108 Q136 108 138 97 Q139 91 133 91"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
