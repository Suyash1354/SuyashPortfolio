import React, { useEffect, useMemo, useState, useRef } from "react";

const NUM_STRIPS = 14;
const rand = (min, max) => Math.random() * (max - min) + min;

const CENTER_X = 500;
const CENTER_Y = 300;

const getOffscreenPoint = (side) => {
  switch (side) {
    case "top": return { x: rand(-100, 1100), y: rand(-250, -50) };
    case "bottom": return { x: rand(-100, 1100), y: rand(650, 850) };
    case "left": return { x: rand(-250, -50), y: rand(-100, 700) };
    case "right": return { x: rand(1050, 1250), y: rand(-100, 700) };
    case "corner-tl": return { x: rand(-250, -50), y: rand(-250, -50) };
    case "corner-tr": return { x: rand(1050, 1250), y: rand(-250, -50) };
    case "corner-bl": return { x: rand(-250, -50), y: rand(650, 850) };
    case "corner-br":
    default: return { x: rand(1050, 1250), y: rand(650, 850) };
  }
};

const SIDES = ["top", "bottom", "left", "right", "corner-tl", "corner-tr", "corner-bl", "corner-br"];
const randomSide = () => SIDES[Math.floor(rand(0, SIDES.length))];

const generatePath = () => {
  const entrySide = randomSide();
  let exitSide = randomSide();
  while (exitSide === entrySide) exitSide = randomSide();

  const start = getOffscreenPoint(entrySide);
  const end = getOffscreenPoint(exitSide);

  const pullX = CENTER_X + rand(-180, 180);
  const pullY = CENTER_Y + rand(-120, 120);

  const cp1x = start.x + (pullX - start.x) * rand(0.35, 0.55) + rand(-60, 60);
  const cp1y = start.y + (pullY - start.y) * rand(0.35, 0.55) + rand(-60, 60);
  const cp2x = end.x + (pullX - end.x) * rand(0.35, 0.55) + rand(-60, 60);
  const cp2y = end.y + (pullY - end.y) * rand(0.35, 0.55) + rand(-60, 60);

  return `M ${start.x} ${start.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${end.x} ${end.y}`;
};

// Detect whether this page load was a reload vs a fresh navigation
const getNavigationType = () => {
  const [entry] = performance.getEntriesByType("navigation");
  if (entry) return entry.type; // "navigate" | "reload" | "back_forward" | "prerender"
  // Fallback for older browsers
  if (performance.navigation) {
    return performance.navigation.type === 1 ? "reload" : "navigate";
  }
  return "navigate";
};

const FAKE_TOTAL_DURATION = 5000; // total time to show loader on fresh visits
const FAKE_THRESHOLD = 3000; // only pad out if real load finishes before this

const Loader = ({ onFinish }) => {
  const [hide, setHide] = useState(false);
  const startTimeRef = useRef(null);

  const strips = useMemo(
    () =>
      Array.from({ length: NUM_STRIPS }).map((_, i) => ({
        id: i,
        d: generatePath(),
        drawDur: rand(1.5, 3.5),
        drawDelay: rand(0, 0.5),
      })),
    [],
  );

  useEffect(() => {
    let unmountTimeout;
    let paddingTimeout;
    startTimeRef.current = performance.now();

    const dismiss = () => {
      setHide(true);
      unmountTimeout = setTimeout(() => {
        if (onFinish) onFinish();
      }, 700);
    };

    const handleRealLoad = () => {
      const isReload = getNavigationType() === "reload";
      const elapsed = performance.now() - startTimeRef.current;

      if (isReload) {
        // Reload while surfing: no fake padding, dismiss as soon as actually loaded
        dismiss();
        return;
      }

      if (elapsed < FAKE_THRESHOLD) {
        // Fresh visit AND loaded fast: pad out to the full fake duration
        const remaining = FAKE_TOTAL_DURATION - elapsed;
        paddingTimeout = setTimeout(dismiss, remaining);
      } else {
        // Fresh visit but took a while to load: just dismiss, no extra padding
        dismiss();
      }
    };

    if (document.readyState === "complete") {
      handleRealLoad();
    } else {
      window.addEventListener("load", handleRealLoad);
    }

    return () => {
      clearTimeout(unmountTimeout);
      clearTimeout(paddingTimeout);
      window.removeEventListener("load", handleRealLoad);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-700 ease-in-out ${
        hide ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
      >
        {strips.map((s) => (
          <path
            key={s.id}
            d={s.d}
            fill="none"
            stroke="#DB6507"
            strokeWidth="3"
            strokeLinecap="round"
            className="loader-strip"
            style={{
              "--draw-dur": `${s.drawDur}s`,
              "--draw-delay": `${s.drawDelay}s`,
            }}
          />
        ))}
      </svg>

      <h1 className="relative z-10 font-[Heading] text-white lg:text-[3vw] md:text-[4vw] text-[4vw] leading-none tracking-wide text-center px-4 select-none">
        WHAT'S THE RUSH?
      </h1>

      <style>{`
        .loader-strip {
          stroke-dasharray: 2200;
          stroke-dashoffset: 2200;
          animation: draw-in var(--draw-dur) var(--draw-delay) ease-in-out infinite alternate;
          filter: drop-shadow(0 0 6px rgba(219, 101, 7, 0.35));
        }

        @keyframes draw-in {
          0% {
            stroke-dashoffset: 2200;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;