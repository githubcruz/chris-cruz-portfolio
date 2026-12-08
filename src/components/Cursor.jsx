"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;
    const element = cursorRef.current;
    let mx = 0, my = 0, x = 0, y = 0;
    let visible = false, raf = null, last = 0;

    const render = () => {
      element.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
    };
    const frame = (now) => {
      raf = null;
      const dt = Math.max(0, now - last);
      last = now;
      const k = 1 - Math.pow(0.7, dt / (1000 / 60));
      x += (mx - x) * k;
      y += (my - y) * k;
      if (Math.hypot(mx - x, my - y) <= 0.25) {
        x = mx;
        y = my;
        render();
        return;
      }
      render();
      raf = requestAnimationFrame(frame);
    };
    const hide = () => {
      visible = false;
      element.style.opacity = "0";
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };
    const move = (event) => {
      if (event.pointerType === "touch" || event.target?.closest?.("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) {
        hide();
        return;
      }
      mx = event.clientX;
      my = event.clientY;
      if (!visible) {
        x = mx;
        y = my;
        render();
        visible = true;
        element.style.opacity = "1";
      }
      if (raf === null) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const leave = (event) => { if (!event.relatedTarget) hide(); };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("blur", hide);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 32,
        height: 32,
        border: "1px solid rgba(255,255,255,0.6)",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.2)",
        backdropFilter: "blur(4px) brightness(0.82)",
        WebkitBackdropFilter: "blur(4px) brightness(0.82)",
        pointerEvents: "none",
        zIndex: 99999,
        opacity: 0,
        willChange: "transform",
        transition: "opacity 200ms linear",
      }}
    />
  );
}
