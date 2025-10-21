// src/Ticker.jsx
import React from "react";
import "./ticker.css";

/**
 * props:
 * - items: [{ src, alt }]  // images to show
 * - speed: CSS time string, e.g. "35s"
 * - reverse: boolean       // scroll direction
 * - height: number         // px height of the strip (optional)
 * - gap: number            // px gap between items (optional)
 */
export default function Ticker({
  items = [],
  speed = "35s",
  reverse = false,
  height = 140,
  gap = 24,
  ariaLabel = "Scrolling gallery",
}) {
  // Duplicate the list to create a perfectly seamless loop
  const loop = [...items, ...items];

  return (
    <div
      className={`ticker ${reverse ? "ticker--reverse" : ""}`}
      style={{ "--ticker-speed": speed, "--ticker-gap": `${gap}px`, "--ticker-h": `${height}px` }}
      aria-label={ariaLabel}
      role="region"
    >
      <ul className="ticker__track">
        {loop.map((it, i) => (
          <li className="ticker__item" key={`${i}-${it.src}`}>
            <img
              src={it.src}
              alt={it.alt ?? ""}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
