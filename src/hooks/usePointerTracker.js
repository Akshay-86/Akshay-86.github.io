"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const DEFAULT_COORDS = Object.freeze({
  x: 0,
  y: 0,
  mx: 0,
  my: 0,
  px: 50,
  py: 50,
  active: false,
});

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function resetElementVars(element) {
  if (!element || typeof element.style === "undefined") return;
  element.style.setProperty("--mx", "0");
  element.style.setProperty("--my", "0");
  element.style.setProperty("--px", "50%");
  element.style.setProperty("--py", "50%");
  element.style.setProperty("--pointer-active", "0");
}

function applyElementVars(element, next, tiltMax = 0) {
  if (!element || typeof element.style === "undefined") return;
  element.style.setProperty("--mx", next.mx.toFixed(4));
  element.style.setProperty("--my", next.my.toFixed(4));
  element.style.setProperty("--px", `${next.px.toFixed(2)}%`);
  element.style.setProperty("--py", `${next.py.toFixed(2)}%`);
  element.style.setProperty("--pointer-active", next.active ? "1" : "0");

  if (tiltMax > 0) {
    const rx = next.active ? (-next.my * tiltMax).toFixed(3) : "0";
    const ry = next.active ? (next.mx * tiltMax).toFixed(3) : "0";
    element.style.setProperty("--card-rx", `${rx}deg`);
    element.style.setProperty("--card-ry", `${ry}deg`);
    element.style.setProperty("--card-px", `${next.px.toFixed(2)}%`);
    element.style.setProperty("--card-py", `${next.py.toFixed(2)}%`);
  }
}

/**
 * High-frequency pointer tracker that writes CSS custom properties directly
 * onto `ref.current` inside a `requestAnimationFrame` throttle to avoid
 * per-frame React re-renders.
 *
 * CSS vars updated on target:
 * - `--mx` (-1..1), `--my` (-1..1)
 * - `--px` (0%..100%), `--py` (0%..100%)
 * - `--pointer-active` (0 | 1)
 * - optional `--card-rx`, `--card-ry`, `--card-px`, `--card-py` when `tiltMax > 0`
 */
export function usePointerTracker(ref, options = {}) {
  const {
    disabled = false,
    trackTextCoords = false,
    onCoords,
    attachToRef = true,
    resetOnLeave = true,
    tiltMax = 0,
  } = options || {};

  const [coords, setCoords] = useState(DEFAULT_COORDS);
  const [envBlocked, setEnvBlocked] = useState(false);

  const rafIdRef = useRef(0);
  const pendingRef = useRef(null);
  const onCoordsRef = useRef(onCoords);
  const lastTextRef = useRef(DEFAULT_COORDS);

  useEffect(() => {
    onCoordsRef.current = onCoords;
  }, [onCoords]);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return undefined;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const updateEnv = () => {
      setEnvBlocked(reducedMotionQuery.matches || coarsePointerQuery.matches);
    };

    updateEnv();

    reducedMotionQuery.addEventListener?.("change", updateEnv);
    coarsePointerQuery.addEventListener?.("change", updateEnv);

    return () => {
      reducedMotionQuery.removeEventListener?.("change", updateEnv);
      coarsePointerQuery.removeEventListener?.("change", updateEnv);
    };
  }, []);

  const isTrackingDisabled = Boolean(disabled || envBlocked);

  const flushPending = useCallback(() => {
    rafIdRef.current = 0;
    const pending = pendingRef.current;
    pendingRef.current = null;
    if (!pending) return;

    const { element, clientX, clientY } = pending;
    if (!element || typeof element.getBoundingClientRect !== "function") return;

    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const rawX = clamp(clientX - rect.left, 0, rect.width);
    const rawY = clamp(clientY - rect.top, 0, rect.height);
    const normX = clamp(rawX / rect.width, 0, 1);
    const normY = clamp(rawY / rect.height, 0, 1);

    const next = {
      x: Math.round(rawX),
      y: Math.round(rawY),
      mx: Number((normX * 2 - 1).toFixed(4)),
      my: Number((normY * 2 - 1).toFixed(4)),
      px: Number((normX * 100).toFixed(2)),
      py: Number((normY * 100).toFixed(2)),
      active: true,
    };

    applyElementVars(element, next, tiltMax);
    onCoordsRef.current?.(next);

    if (trackTextCoords) {
      const prev = lastTextRef.current;
      if (
        prev.x !== next.x ||
        prev.y !== next.y ||
        prev.active !== next.active
      ) {
        lastTextRef.current = next;
        setCoords(next);
      }
    }
  }, [tiltMax, trackTextCoords]);

  const handlePointerMove = useCallback(
    (event) => {
      if (isTrackingDisabled) return;
      if (event?.pointerType === "touch") return;

      const element = ref?.current || event?.currentTarget;
      if (!element) return;

      pendingRef.current = {
        element,
        clientX: event.clientX,
        clientY: event.clientY,
      };

      if (!rafIdRef.current && typeof window !== "undefined") {
        rafIdRef.current = window.requestAnimationFrame(flushPending);
      }
    },
    [flushPending, isTrackingDisabled, ref]
  );

  const handlePointerLeave = useCallback(
    (event) => {
      if (rafIdRef.current && typeof window !== "undefined") {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      pendingRef.current = null;

      if (!resetOnLeave) return;

      const element = ref?.current || event?.currentTarget;
      resetElementVars(element);
      if (tiltMax > 0 && element && typeof element.style !== "undefined") {
        element.style.setProperty("--card-rx", "0deg");
        element.style.setProperty("--card-ry", "0deg");
        element.style.setProperty("--card-px", "50%");
        element.style.setProperty("--card-py", "50%");
      }

      onCoordsRef.current?.(DEFAULT_COORDS);

      if (trackTextCoords) {
        lastTextRef.current = DEFAULT_COORDS;
        setCoords(DEFAULT_COORDS);
      }
    },
    [ref, resetOnLeave, tiltMax, trackTextCoords]
  );

  useEffect(() => {
    const element = ref?.current;
    resetElementVars(element);

    if (!element || !attachToRef || isTrackingDisabled) {
      if (trackTextCoords) {
        lastTextRef.current = DEFAULT_COORDS;
        setCoords(DEFAULT_COORDS);
      }
      return () => {
        if (rafIdRef.current && typeof window !== "undefined") {
          window.cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = 0;
        }
      };
    }

    element.addEventListener("pointermove", handlePointerMove, { passive: true });
    element.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    element.addEventListener("pointercancel", handlePointerLeave, { passive: true });

    return () => {
      element.removeEventListener("pointermove", handlePointerMove);
      element.removeEventListener("pointerleave", handlePointerLeave);
      element.removeEventListener("pointercancel", handlePointerLeave);
      if (rafIdRef.current && typeof window !== "undefined") {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      pendingRef.current = null;
      resetElementVars(element);
    };
  }, [
    attachToRef,
    handlePointerLeave,
    handlePointerMove,
    isTrackingDisabled,
    ref,
    trackTextCoords,
  ]);

  const bindHandlers = useMemo(
    () => ({
      onPointerMove: handlePointerMove,
      onPointerLeave: handlePointerLeave,
      onPointerCancel: handlePointerLeave,
    }),
    [handlePointerLeave, handlePointerMove]
  );

  return { coords, bindHandlers };
}

export default usePointerTracker;
