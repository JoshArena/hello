// FitText.jsx
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Props:
 *  - children
 *  - minPx / maxPx (increase maxPx a lot if you want it to grow on big screens)
 *  - className
 *  - onFit?: (sizePx) => void
 */
export default function FitText({
  children,
  minPx = 16,
  maxPx = 1000,           // ↑ allow growth on wide screens
  className = "",
  onFit
}) {
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const [fontSize, setFontSize] = useState(minPx);

  const fit = useCallback(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;

    // Measure using a neutral seed size so we get true natural width
    const seedPx = 100;
    text.style.whiteSpace = "nowrap";
    text.style.fontSize = `${seedPx}px`;
    text.style.display = "inline-block";   // natural shrink-to-fit
    // IMPORTANT: do NOT set width:100% on the text element you measure

    const targetWidth = Math.max(1, wrap.clientWidth);
    const naturalWidth = Math.max(1, text.scrollWidth); // width at seedPx
    const idealPx = (seedPx * targetWidth) / naturalWidth;

    const next = Math.max(minPx, Math.min(maxPx, idealPx));
    requestAnimationFrame(() => {
      setFontSize(next);
      onFit?.(next);
    });
  }, [minPx, maxPx, onFit]);

  useLayoutEffect(() => {
    fit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => fit());
    ro.observe(wrap);
    document.fonts?.ready?.then(() => fit()); // refit once webfonts load
    const onResize = () => fit();
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [fit]);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ width: "100%", overflow: "hidden" }}
    >
      <span
        ref={textRef}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          lineHeight: 1.1,
          fontFamily: "'TimesNewRomanMTCondensed', serif",
          // NOTE: no width:100% here; we need the natural width for measuring
          fontSize: `${fontSize}px`,
          transform: "translateZ(0)" // avoids subpixel jitter in some browsers
        }}
      >
        {children}
      </span>
    </div>
  );
}
