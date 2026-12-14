"use client";

import { useSyncExternalStore } from "react";
import { isHolidaySeason } from "@/lib/holiday";
import { Snowfall } from "./Snowfall";
import { SantaSleigh } from "./SantaSleigh";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getSnapshot = () =>
  isHolidaySeason() && !window.matchMedia(REDUCED_MOTION).matches;

// Never render on the server: the date check must happen in the visitor's
// browser so the effects switch off on Jan 1 even on cached pages.
const getServerSnapshot = () => false;

export function HolidayEffects() {
  const active = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (!active) return null;

  return (
    <div aria-hidden="true">
      <Snowfall />
      <SantaSleigh />
    </div>
  );
}
