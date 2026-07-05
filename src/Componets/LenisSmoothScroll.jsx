import React, { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LenisSmoothScroll = ({ children }) => {
  useEffect(() => {
    // 1. Initialize Lenis with cinematic, high-inertia configurations
    const lenis = new Lenis({
      duration: 1.5, // Slightly higher duration for that slow, heavy, cinematic feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Premium exponential ease-out
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1, // Keep natural wheel speed but smoothed out
      touchMultiplier: 1.5, // Snappy response on mobile tracks
    });

    // 2. Connect Lenis directly to GSAP's ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // 3. Hook into GSAP's global RAF ticker loop for sub-frame synchronization
    const updateTicker = (time) => {
      lenis.raf(time * 1000); // Sync time delta
    };
    gsap.ticker.add(updateTicker);

    // 4. Disable lag smoothing so aggressive ScrollTriggers (like your Archive zoom) don't drift
    gsap.ticker.lagSmoothing(0);

    // 5. Expose instance globally so your dynamic MenuCard can halt/resume the engine
    window.lenis = lenis;

    // Clean up on component unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
      window.lenis = null;
    };
  }, []);

  return <>{children}</>;
};

export default LenisSmoothScroll;