"use client";

import { useEffect, useRef, type RefObject } from "react";
import { shortestTurn, type Place } from "@/lib/globe";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const AUTO_SPEED = 9; // degrees per second
const DRAG_DEGREES_PER_PIXEL = 0.5;
const DRAG_THRESHOLD = 6; // pixels before a press counts as a drag instead of a click
const MAX_TILT = 80;
const START_TILT = -12;

const clampTilt = (tilt: number) => Math.max(-MAX_TILT, Math.min(MAX_TILT, tilt));
/** How far to move towards a target in this frame, independent of the frame rate */
const ease = (rate: number, seconds: number) => 1 - Math.exp(-rate * seconds);

type Options = {
  /** Place to bring to the front, or null to keep turning */
  target: Place | null;
  /** Stands still, so that a hovered tile can be clicked */
  paused: boolean;
};

/**
 * Turns the globe by itself, by dragging, and towards a target.
 * `areaRef` receives the drag, `globeRef` is the element that turns.
 */
export function useGlobeRotation(
  areaRef: RefObject<HTMLElement | null>,
  globeRef: RefObject<HTMLElement | null>,
  { target, paused }: Options,
) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Read by the animation loop, so that a change does not restart it.
  const options = useRef({ target, paused, reducedMotion });
  useEffect(() => {
    options.current = { target, paused, reducedMotion };
  }, [target, paused, reducedMotion]);

  useEffect(() => {
    const area = areaRef.current;
    const globe = globeRef.current;
    if (!area || !globe) return;

    let turn = 0;
    let tilt = START_TILT;
    let turnSpeed = 0;
    let tiltSpeed = 0;

    let pointer: number | null = null;
    let dragged = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastMove = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || pointer !== null) return;
      pointer = event.pointerId;
      dragged = false;
      startX = lastX = event.clientX;
      startY = lastY = event.clientY;
      lastMove = event.timeStamp;
      turnSpeed = tiltSpeed = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      if (!dragged) {
        if (Math.hypot(event.clientX - startX, event.clientY - startY) < DRAG_THRESHOLD) return;
        dragged = true;
        area.setPointerCapture(event.pointerId);
      }
      const turnBy = (event.clientX - lastX) * DRAG_DEGREES_PER_PIXEL;
      const tiltBy = -(event.clientY - lastY) * DRAG_DEGREES_PER_PIXEL;
      const seconds = Math.max((event.timeStamp - lastMove) / 1000, 0.001);
      turn += turnBy;
      tilt = clampTilt(tilt + tiltBy);
      // Average over a few moves, so that the glide after letting go is smooth.
      turnSpeed += (turnBy / seconds - turnSpeed) * 0.3;
      tiltSpeed += (tiltBy / seconds - tiltSpeed) * 0.3;
      lastX = event.clientX;
      lastY = event.clientY;
      lastMove = event.timeStamp;
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerId !== pointer) return;
      pointer = null;
      const restedBeforeRelease = event.timeStamp - lastMove > 100;
      if (restedBeforeRelease || options.current.reducedMotion) turnSpeed = tiltSpeed = 0;
    };

    // The click that follows a drag must not open a project.
    const onClick = (event: MouseEvent) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    };
    const onDragStart = (event: DragEvent) => event.preventDefault();

    let frame = 0;
    let lastFrame = performance.now();
    const animate = (time: number) => {
      const seconds = Math.min(Math.max(time - lastFrame, 0) / 1000, 0.1);
      lastFrame = time;
      const { target, paused, reducedMotion } = options.current;

      if (pointer === null) {
        if (target && !reducedMotion) {
          const step = ease(5, seconds);
          turn += shortestTurn(turn, -target.turn) * step;
          tilt += (-target.tilt - tilt) * step;
          turnSpeed = tiltSpeed = 0;
        } else {
          const autoSpeed = paused || reducedMotion ? 0 : AUTO_SPEED;
          const step = ease(2.5, seconds);
          turnSpeed += (autoSpeed - turnSpeed) * step;
          tiltSpeed += (0 - tiltSpeed) * step;
          turn += turnSpeed * seconds;
          tilt = clampTilt(tilt + tiltSpeed * seconds);
        }
      }

      globe.style.transform = `rotateX(${tilt}deg) rotateY(${turn}deg)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    area.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    area.addEventListener("click", onClick, { capture: true });
    area.addEventListener("dragstart", onDragStart);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      area.removeEventListener("click", onClick, { capture: true });
      area.removeEventListener("dragstart", onDragStart);
    };
  }, [areaRef, globeRef]);
}
