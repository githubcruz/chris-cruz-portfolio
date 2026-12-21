"use client";

import { useEffect, useRef, useState } from "react";
import "./PortfolioImageLightbox.css";

const IMAGE_FILE = /\.(?:avif|gif|jpe?g|png|svg|webp)$/i;

export default function PortfolioImageLightbox() {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const timerRef = useRef(null);
  const stageRef = useRef(null);
  const [image, setImage] = useState(null);
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);

  // Keep native links as a fallback (and preserve modifier-click / new-tab behavior).
  useEffect(() => {
    function openImage(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("article#portfolio-content-start a[href]");
      if (!link || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !IMAGE_FILE.test(url.pathname)) return;
      const dialog = dialogRef.current;
      if (!dialog || typeof dialog.showModal !== "function" || dialog.open) return;
      event.preventDefault();
      triggerRef.current = link;
      // Cropped previews open the complete source, so describe that source rather than its first panel.
      const sourceLabel = link.querySelector("[data-artwork-panel]") ? link.getAttribute("aria-label")?.replace(/^View full-size image:\s*/i, "") : null;
      const alt = sourceLabel || link.querySelector("img")?.alt || link.closest("figure")?.querySelector("img")?.alt || link.getAttribute("aria-label") || link.textContent.trim() || "Portfolio artwork";
      setFailed(false);
      setZoomed(false);
      setImage({ src: url.href, alt });
    }
    document.addEventListener("click", openImage);
    return () => document.removeEventListener("click", openImage);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!image || !dialog || dialog.open) return;
    dialog.removeAttribute("data-closing");
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
  }, [image]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function finishClose() {
    clearTimeout(timerRef.current);
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }

  function close() {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.hasAttribute("data-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClose();
      return;
    }
    dialog.setAttribute("data-closing", "");
    timerRef.current = setTimeout(finishClose, 180);
  }

  function onClosed() {
    clearTimeout(timerRef.current);
    dialogRef.current?.removeAttribute("data-closing");
    setImage(null);
    setZoomed(false);
    if (triggerRef.current?.isConnected) triggerRef.current.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  function toggleZoom() {
    setZoomed(value => !value);
    stageRef.current?.scrollTo(0, 0);
  }

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-image-lightbox"
      aria-label="Expanded portfolio image"
      onCancel={event => { event.preventDefault(); close(); }}
      onClose={onClosed}
      onClick={event => { if (event.target === event.currentTarget) close(); }}
    >
      {image && <>
        <div className="portfolio-image-lightbox__toolbar">
          <div className="portfolio-image-lightbox__actions">
            {!failed && <button type="button" className="portfolio-image-lightbox__action" onClick={toggleZoom} aria-pressed={zoomed}>
              {zoomed ? "Fit to screen" : "Actual size"}
            </button>}
            <a className="portfolio-image-lightbox__action" href={image.src} target="_blank" rel="noopener noreferrer">Open original <span aria-hidden="true">↗</span></a>
          </div>
          <button ref={closeRef} type="button" aria-label="Close expanded image" className="portfolio-image-lightbox__close" onClick={close}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div ref={stageRef} className="portfolio-image-lightbox__stage" data-zoomed={zoomed ? "" : undefined} tabIndex={zoomed ? 0 : undefined} aria-label={zoomed ? "Scrollable full-resolution image" : undefined} onClick={event => { if (event.target === event.currentTarget && !zoomed) close(); }}>
          {failed ? <p role="status" className="portfolio-image-lightbox__error">This image could not be loaded. Try opening the original.</p> :
            // eslint-disable-next-line @next/next/no-img-element
            <img className="portfolio-image-lightbox__image" src={image.src} alt={image.alt} onError={() => setFailed(true)} />}
        </div>
      </>}
    </dialog>
  );
}
