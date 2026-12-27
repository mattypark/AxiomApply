"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/**
 * klinn's counter: every digit is a 0–9 column that rolls into place the first
 * time the number scrolls into view. Commas stay put.
 *
 * Before hydration (and with reduced motion) only the plain formatted number is
 * rendered so SSR HTML, AI crawlers, and screen readers read clean text (e.g.
 * "25,247") instead of raw 0–9 digit strips. Once mounted on the client with
 * motion enabled, the animated columns mount with aria-hidden="true" alongside
 * an sr-only span holding the exact formatted number.
 */
export function RollingNumber({
  value,
  className = "",
  bounceEvery,
}: {
  value: number;
  className?: string;
  /**
   * Once rolled in, the digits give a small staggered hop every N ms — alive,
   * never distracting. Off when omitted, and always off under reduced motion.
   */
  bounceEvery?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  const [beat, setBeat] = useState(0);
  const text = value.toLocaleString("en-US");

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setMounted(true);
    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        // One frame at zero first, so the transition has somewhere to start.
        requestAnimationFrame(() => setShown(true));
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Re-keying the digit row replays its CSS bounce; the roll itself is not
  // replayed, because the columns remount already sitting on their digits.
  useEffect(() => {
    if (!shown || !bounceEvery) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setBeat((n) => n + 1), bounceEvery);
    return () => window.clearInterval(timer);
  }, [shown, bounceEvery]);

  return (
    // Each digit is shown through a one-line window, so the line must be taller
    // than the glyphs: at a tight display leading the window shaved the tops
    // and bottoms off the digits. The negative margin gives the height back
    // so the number sits exactly where it did.
    <span ref={ref} className={`my-[-0.09em] inline-flex leading-[1.18] tabular-nums ${className}`}>
      {!mounted ? (
        text
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden="true" className="inline-flex" key={beat}>
            {text.split("").map((char, index) => {
              const hop = beat > 0 ? "ax-hop" : "";
              const delay = { animationDelay: `${index * 70}ms` };
              if (!/\d/.test(char)) {
                // Display tracking pulls the next digit over a comma's tail (8 sat
                // on top of it). Separators get their space back on both sides.
                return (
                  <span key={index} className={`ml-[0.03em] mr-[0.08em] inline-block ${hop}`} style={delay}>
                    {char}
                  </span>
                );
              }
              const digit = armed && !shown ? 0 : Number(char);
              return (
                // Clip only top and bottom: display tracking is negative, so each
                // window is narrower than its glyph and a side clip shaves wide
                // digits like 8 and 0.
                <span key={index} className={`inline-block h-[1lh] overflow-x-visible overflow-y-clip ${hop}`} style={delay}>
                  <span
                    className="ax-roll"
                    style={{ "--digit": digit, "--roll-delay": `${index * 70}ms` } as CSSProperties}
                  >
                    {Array.from({ length: 10 }, (_, n) => (
                      <span key={n}>{n}</span>
                    ))}
                  </span>
                </span>
              );
            })}
          </span>
        </>
      )}
    </span>
  );
}
