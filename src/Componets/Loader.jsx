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

// Added default value for minDuration in case it's not passed
const Loader = ({ onFinish, minDuration = 5000 }) => {
  const [hide, setHide] = useState(false);
  
  // Use refs to track status across async timeouts without re-renders
  const isLoadedRef = useRef(false);
  const isTimeUpRef = useRef(false);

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

    // This handles checking if BOTH conditions are met before fading out
    const attemptDismissal = () => {
      if (isLoadedRef.current && isTimeUpRef.current) {
        setHide(true);
        // Wait for CSS opacity transition (700ms) to complete before unmounting
        unmountTimeout = setTimeout(() => {
          if (onFinish) onFinish();
        }, 700);
      }
    };

    // 1. Start the minimum duration timer
    const timer = setTimeout(() => {
      isTimeUpRef.current = true;
      attemptDismissal();
    }, minDuration);

    // 2. Monitor actual network/window load status
    const handleWindowLoad = () => {
      isLoadedRef.current = true;
      attemptDismissal();
    };

    if (document.readyState === "complete") {
      isLoadedRef.current = true;
      attemptDismissal();
    } else {
      window.addEventListener("load", handleWindowLoad);
    }

    // Cleanup timers and events
    return () => {
      clearTimeout(timer);
      clearTimeout(unmountTimeout);
      window.removeEventListener("load", handleWindowLoad);
    };
  }, [onFinish, minDuration]);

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
    /* Changed 'forwards' to 'infinite alternate' so they loop dynamically */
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