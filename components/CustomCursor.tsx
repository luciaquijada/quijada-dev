"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  '[role="button"]',
  '[role="link"]',
  "label[for]",
  "summary",
  ".hover-card",
  ".hover-badge",
].join(",");

const TEXT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""]';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const forcedQuery = window.matchMedia("(forced-colors: active)");

    const syncEnabled = () => {
      setEnabled(
        pointerQuery.matches && !motionQuery.matches && !forcedQuery.matches
      );
    };

    syncEnabled();
    pointerQuery.addEventListener("change", syncEnabled);
    motionQuery.addEventListener("change", syncEnabled);
    forcedQuery.addEventListener("change", syncEnabled);

    return () => {
      pointerQuery.removeEventListener("change", syncEnabled);
      motionQuery.removeEventListener("change", syncEnabled);
      forcedQuery.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    if (!dot) {
      return () => {
        document.documentElement.classList.remove("has-custom-cursor");
      };
    }

    const mouse = { x: -100, y: -100 };
    let visible = false;
    let hovering = false;
    let overText = false;
    let pressed = false;
    let rafId = 0;
    let needsHitTest = false;

    const applyVisibility = () => {
      const show = visible && !overText;
      dot.style.opacity = show ? "1" : "0";
    };

    const applyStateClasses = () => {
      const isHovering = hovering && !overText;
      const isPressed = pressed && !overText;
      dot.classList.toggle("is-hovering", isHovering);
      dot.classList.toggle("is-pressed", isPressed);
    };

    // Un solo rAF: posición + hit-test (evita closest() en cada mouseover).
    const render = () => {
      rafId = 0;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;

      if (!needsHitTest) return;
      needsHitTest = false;

      const el = document.elementFromPoint(mouse.x, mouse.y);
      if (!(el instanceof Element)) {
        overText = false;
        hovering = false;
        applyVisibility();
        applyStateClasses();
        return;
      }

      const nextOverText = Boolean(el.closest(TEXT_SELECTOR));
      const nextHovering =
        !nextOverText && Boolean(el.closest(INTERACTIVE_SELECTOR));

      if (nextOverText !== overText || nextHovering !== hovering) {
        overText = nextOverText;
        hovering = nextHovering;
        applyVisibility();
        applyStateClasses();
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      needsHitTest = true;

      if (!visible) {
        visible = true;
        applyVisibility();
      }

      schedule();
    };

    const handleMouseDown = () => {
      pressed = true;
      applyStateClasses();
    };

    const handleMouseUp = () => {
      pressed = false;
      applyStateClasses();
    };

    const handleMouseEnter = () => {
      visible = true;
      applyVisibility();
    };

    const handleMouseLeave = () => {
      visible = false;
      hovering = false;
      pressed = false;
      applyVisibility();
      applyStateClasses();
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
