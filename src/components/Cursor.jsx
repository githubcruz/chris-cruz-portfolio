"use client";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a[href], button:not(:disabled), [role='button']:not([aria-disabled='true']), [role='link']:not([aria-disabled='true']), summary, label[for]";
const EDITABLE = "input, textarea, select, [contenteditable]:not([contenteditable='false'])";

export default function Cursor() {
  const cursorRef = useRef(null);
  const glassRef = useRef(null);
  const labelRef = useRef(null);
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
    if (!enabled || !cursorRef.current || !glassRef.current) return;
    const element = cursorRef.current;
    const glass = glassRef.current;
    let mx = 0, my = 0, x = 0, y = 0;
    let visible = false, raf = null, last = 0;
    let hovering = false, pressed = false, preview = false;

    const paint = () => {
      const size = (preview ? 2 : hovering ? 1.25 : 1) * (pressed ? 0.84 : 1);
      const filter = preview ? "none" : hovering ? "blur(1.5px) brightness(0.93)" : "blur(4px) brightness(0.82)";
      glass.style.transform = `scale(${size})`;
      glass.style.backdropFilter = filter;
      glass.style.WebkitBackdropFilter = filter;
      glass.style.backgroundColor = preview ? "#0072FF" : hovering ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.2)";
      glass.style.borderColor = preview ? "#0072FF" : hovering ? "rgba(0,114,255,0.35)" : "rgba(255,255,255,0.6)";
      if (labelRef.current) labelRef.current.style.opacity = preview ? "1" : "0";
    };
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
      hovering = false;
      preview = false;
      pressed = false;
      element.style.opacity = "0";
      document.documentElement.removeAttribute("data-portfolio-cursor-active");
      paint();
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };
    const updateHover = (target) => {
      const next = Boolean(target?.closest?.(INTERACTIVE));
      const nextPreview = Boolean(target?.closest?.("[data-project-preview]"));
      if (next !== hovering || nextPreview !== preview) {
        hovering = next;
        preview = nextPreview;
        paint();
      }
    };
    const move = (event) => {
      if (event.pointerType === "touch" || event.target?.closest?.(EDITABLE)) {
        hide();
        return;
      }
      mx = event.clientX;
      my = event.clientY;
      updateHover(event.target);
      if (!visible) {
        x = mx;
        y = my;
        render();
        visible = true;
        element.style.opacity = "1";
        document.documentElement.setAttribute("data-portfolio-cursor-active", "");
      }
      if (raf === null) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const down = (event) => {
      if (!visible || event.pointerType === "touch" || event.button !== 0 || !event.target?.closest?.(INTERACTIVE)) return;
      hovering = true;
      pressed = true;
      paint();
    };
    const up = () => {
      if (!pressed) return;
      pressed = false;
      updateHover(document.elementFromPoint(mx, my));
      paint();
    };
    const scroll = () => {
      if (!visible) return;
      const target = document.elementFromPoint(mx, my);
      if (target?.closest?.(EDITABLE)) hide();
      else updateHover(target);
    };
    const leave = (event) => { if (!event.relatedTarget) hide(); };
    const visibility = () => { if (document.hidden) hide(); };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("scroll", scroll, true);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", visibility);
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
        pointerEvents: "none",
        zIndex: 99999,
        opacity: 0,
        willChange: "transform",
        transition: "opacity 200ms linear",
      }}
    >
      <div
        ref={glassRef}
        style={{
          width: "100%",
          height: "100%",
          border: "1px solid rgba(255,255,255,0.6)",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.2)",
          backdropFilter: "blur(4px) brightness(0.82)",
          WebkitBackdropFilter: "blur(4px) brightness(0.82)",
          transform: "scale(1)",
          transition: "transform 220ms cubic-bezier(0.22,1,0.36,1), backdrop-filter 180ms ease, -webkit-backdrop-filter 180ms ease, background-color 180ms ease, border-color 180ms ease",
        }}
      />
      <span ref={labelRef} style={{ position:"absolute", inset:-16, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12, fontWeight:650, lineHeight:1, gap:3, opacity:0, transition:"opacity 180ms ease", pointerEvents:"none" }}>View <span>↗</span></span>
    </div>
  );
}
