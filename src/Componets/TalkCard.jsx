import React, { forwardRef, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const TalkCard = forwardRef((props, ref) => {
  const { contextSafe } = useGSAP();
  const isOpening = useRef(false);

  const handleMouseEnter = () => {
    if (isOpening.current) return;

    gsap.to(ref.current, {
      y: -10,
      borderRadius: "0px",
      duration: 0.4,
      ease: "expo.out",
    });
  };

  const handleMouseLeave = () => {
    if (isOpening.current) return;

    gsap.to(ref.current, {
      y: 0,
      borderRadius: "32px",
      duration: 0.4,
      ease: "expo.out",
    });
  };

  const scaleUp = contextSafe(() => {
    isOpening.current = true;

    // Stop any hover animation immediately
    gsap.killTweensOf(ref.current);

    // Reset hover position
    gsap.set(ref.current, {
      y: 0,
    });

    const rect = ref.current.getBoundingClientRect();

    // Freeze element at its current position
    gsap.set(ref.current, {
      position: "fixed",
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      margin: 0,
      zIndex: 9999,
    });

    // Expand to fullscreen
    gsap.to(ref.current, {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      duration: 1.3,
      ease: "expo.inOut",
    });
  });

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={scaleUp}
      className="lg:w-34 lg:h-12 w-30 h-10 md:w-34 md:h-12 rounded-full bg-white flex justify-center items-center pb-4 cursor-pointer select-none"
    >
      <h1 className="uppercase font-[IntegralCF] text-[12px]">
        Let's Talk
      </h1>
    </div>
  );
});

export default TalkCard;