import React, { forwardRef, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const MenuCard = forwardRef((props, ref) => {
  const { contextSafe } = useGSAP();
  const isOpening = useRef(false);

  const handleMouseEnter = () => {
    if (isOpening.current) return;

    gsap.to(ref.current, {
      y: 10,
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

    // Stop every running hover animation
    gsap.killTweensOf(ref.current);

    // Reset hover transform
    gsap.set(ref.current, {
      y: 0,
    });

    const rect = ref.current.getBoundingClientRect();

    // Freeze the element in its current position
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
    <section className="w-full h-screen flex justify-center items-start">
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={scaleUp}
        className="bg-white cursor-pointer flex items-center justify-center rounded-full select-none"
        style={{
          width: "136px",
          height: "48px",
        }}
      >
        <h1 className="uppercase font-[IntegralCF] text-[13px] pt-4">
          Menu
        </h1>
      </div>
    </section>
  );
});

export default MenuCard;