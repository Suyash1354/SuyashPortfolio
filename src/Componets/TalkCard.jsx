import React, { forwardRef, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Observer } from "gsap/Observer";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Observer, SplitText);

const TalkCard = forwardRef((props, ref) => {
  const textRef = useRef();
  const contentRef = useRef();
  const headingRef = useRef();
  const arrowRef = useRef();
  const sideRef = useRef();
  const byeRef = useRef();

  const isOpening = useRef(false);
  const isOpen = useRef(false);

  const charsRef = useRef([]);
  const dragObserverRef = useRef(null);
  const scrollYRef = useRef(0);
  const origRect = useRef(null);
  const dragAccum = useRef(0);
  const arrowRevealed = useRef(false);
  const arrowBounceTween = useRef(null);

  const { contextSafe } = useGSAP();

  useGSAP(
    () => {
      const split = new SplitText(headingRef.current.querySelectorAll("span"), {
        type: "chars",
        charsClass: "char",
      });
      charsRef.current = split.chars;

      gsap.set(split.chars, { opacity: 0, filter: "blur(4px)" });

      gsap.set(arrowRef.current, {
        opacity: 0,
        y: -12,
        rotate: 0,
        filter: "blur(4px)",
        pointerEvents: "none",
      });

      gsap.set(sideRef.current.children, {
        opacity: 0,
        y: -12,
        filter: "blur(4px)",
        pointerEvents: "none",
      });
      gsap.set(byeRef.current.children, {
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
      });

      return () => split.revert();
    },
    { scope: headingRef },
  );

  const lockScroll = () => {
    scrollYRef.current = window.scrollY;
    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollYRef.current}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }
  };

  const unlockScroll = () => {
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    document.body.style.paddingRight = "";
    window.scrollTo(0, scrollYRef.current);
  };

  const handleMouseEnter = () => {
    if (isOpening.current || isOpen.current) return;
    gsap.to(ref.current, {
      y: -10,
      borderRadius: "0px",
      duration: 0.4,
      ease: "expo.out",
    });
  };

  const handleMouseLeave = () => {
    if (isOpening.current || isOpen.current) return;
    gsap.to(ref.current, {
      y: 0,
      borderRadius: "32px",
      duration: 0.4,
      ease: "expo.out",
    });
  };

  const handleTopNavEnter = contextSafe((e) => {
    gsap.to(e.currentTarget, {
      scale: 1.15,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  const handleTopNavLeave = contextSafe((e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  });

  const killAllObservers = () => {
    dragObserverRef.current?.kill();
    dragObserverRef.current = null;
  };

  const closeMenu = contextSafe(() => {
    if (!isOpen.current) return;
    isOpen.current = false;
    killAllObservers();

    arrowBounceTween.current?.kill();
    arrowBounceTween.current = null;
    arrowRevealed.current = false;
    gsap.killTweensOf(arrowRef.current);
    gsap.killTweensOf(sideRef.current.children);
    gsap.killTweensOf(byeRef.current.children);

    gsap.set(arrowRef.current, {
      opacity: 0,
      y: -12,
      rotate: 0,
      filter: "blur(4px)",
      pointerEvents: "none",
    });
    gsap.set(sideRef.current.children, {
      opacity: 0,
      y: -12,
      scale: 1,
      filter: "blur(4px)",
      pointerEvents: "none",
    });
    gsap.set(byeRef.current.children, {
      opacity: 0,
      y: 12,
      filter: "blur(4px)",
    });

    gsap.set(charsRef.current, { opacity: 0, filter: "blur(4px)" });

    const rect = origRect.current;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(ref.current, {
          position: "",
          top: "",
          left: "",
          width: "",
          height: "",
          margin: "",
          zIndex: "",
        });
        unlockScroll();
        isOpening.current = false;
      },
    });

    tl.to(contentRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      pointerEvents: "none",
    });

    tl.to(
      ref.current,
      {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
        borderRadius: "32px",
        duration: 1.1,
        ease: "expo.inOut",
      },
      "<0.1",
    );

    tl.to(
      textRef.current,
      {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      },
      "-=0.3",
    );
  });

  const revealArrow = contextSafe(() => {
    if (arrowRevealed.current) return;
    arrowRevealed.current = true;

    const topItems = sideRef.current.children;
    const bottomItems = byeRef.current.children;

    gsap.to(arrowRef.current, {
      opacity: 1,
      y: 0,
      rotate: 180,
      filter: "blur(0px)",
      duration: 2,
      ease: "power2.out",
      pointerEvents: "auto",
      onComplete: () => {
        arrowBounceTween.current = gsap.to(arrowRef.current, {
          y: 10,
          duration: 0.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      },
    });

    gsap.to(topItems, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 2,
      stagger: 0.15,
      ease: "power2.out",
      pointerEvents: "auto",
    });

    gsap.to(bottomItems, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 2,
      stagger: 0.15,
      ease: "power2.out",
    });

    // Detect if device supports physical touch inputs
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    // Drag-to-close: ONLY initialized on Desktop (Non-touch devices)
    if (!isTouchDevice) {
      dragObserverRef.current = Observer.create({
        target: window,
        type: "pointer",
        dragMinimum: 2,
        onPress: () => {
          dragAccum.current = 0;
        },
        onDrag: (self) => {
          if (self.deltaY > 0) {
            dragAccum.current += self.deltaY;
          }

          const CLOSE_THRESHOLD = 120;
          if (dragAccum.current > CLOSE_THRESHOLD) {
            closeMenu();
          }
        },
        onRelease: () => {
          dragAccum.current = 0;
        },
      });
    }
  });

  const startReveal = contextSafe(() => {
    const chars = charsRef.current;
    if (!chars.length) return;

    gsap.to(chars, {
      opacity: 1,
      filter: "blur(0px)",
      stagger: 0.08,
      duration: 0.4,
      ease: "power1.out",
      onComplete: revealArrow,
    });
  });

  const scaleUp = contextSafe(() => {
    if (isOpening.current || isOpen.current) return;
    isOpening.current = true;
    lockScroll();

    gsap.killTweensOf(ref.current);
    gsap.set(ref.current, { y: 0 });

    const rect = ref.current.getBoundingClientRect();
    origRect.current = rect;

    gsap.set(ref.current, {
      position: "fixed",
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      margin: 0,
      zIndex: 9999,
    });

    gsap.to(ref.current, {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      duration: 1.3,
      ease: "expo.inOut",
      onComplete: () => {
        isOpen.current = true;
        gsap.to(contentRef.current, {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          pointerEvents: "auto",
          onComplete: startReveal,
        });
      },
    });

    gsap.to(textRef.current, { opacity: 0, duration: 0.2, ease: "power2.out" });
  });

  return (
  <div
    ref={ref}
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    onClick={scaleUp}
    className="bg-white cursor-pointer flex items-center lg:w-34 lg:h-12 w-30 h-10 md:w-34 md:h-12 justify-center rounded-full select-none relative overflow-hidden"
  >
    <h1 ref={textRef} className="uppercase font-[IntegralCF] text-[12px] pb-4">
      Let's Talk
    </h1>

    <div
      ref={contentRef}
      className="absolute inset-0 w-full h-full text-black"
      style={{ opacity: 0, pointerEvents: "none" }}
    >
      {/* Top Nav: pointer-events now controlled entirely by GSAP (see revealArrow / closeMenu),
          not hardcoded via Tailwind, so links can't be hit while hidden/animating in the closed state */}
      <div
        ref={sideRef}
        className="absolute top-6 left-6 right-6 z-30 uppercase font-[SubHeading] text-[13px] text-center md:text-left flex flex-col items-center gap-2 md:flex-row md:justify-between"
      >
        <a
          href="https://github.com/Suyash1354"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={handleTopNavEnter}
          onMouseLeave={handleTopNavLeave}
          className="inline-block"
        >
          Github
        </a>

        <a
          href="https://www.linkedin.com/in/suyashpatil13/"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={handleTopNavEnter}
          onMouseLeave={handleTopNavLeave}
          className="inline-block"
        >
          Linkedin
        </a>

        <a
          href="mailto:patilsuyash31@gmail.com"
          onMouseEnter={handleTopNavEnter}
          onMouseLeave={handleTopNavLeave}
          className="normal-case inline-block"
        >
          patilsuyash31@gmail.com
        </a>
      </div>

      {/* Center Heading */}
      {/* Center Heading */}
<div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
  <h1
    ref={headingRef}
    className="font-[Heading] uppercase text-[12vw] leading-none text-center"
  >
    <span>ALRIGHT...</span>
    <span>TALK</span>
  </h1>

  {/* Arrow: below heading on mobile, repositioned into bottom row on desktop */}
  <div className="mt-6 md:mt-0 md:absolute md:bottom-6 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center px-2">
    <img
      ref={arrowRef}
      src="/arrowup.svg"
      alt="Close"
      className="w-8 h-8 cursor-pointer"
      onClick={(e) => {
        e.stopPropagation();
        closeMenu();
      }}
    />
  </div>
</div>

      {/* Bottom Nav: text-only columns stay pointer-events-none (nothing clickable in them);
          only the arrow toggles pointer-events via GSAP */}
      <div
        ref={byeRef}
        className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none uppercase font-[SubHeading] text-[14px] md:text-[18px] flex items-end justify-between"
      >
        {/* Left Column (Mobile: stacked | Desktop: horizontal with big gap) */}
        <div className="flex flex-col items-center gap-1 md:flex-row md:gap-12">
          <span>Got a story?</span>
          <span>A brand?</span>
        </div>

        

        {/* Right Column (Mobile: stacked | Desktop: horizontal with big gap) */}
        <div className="flex flex-col items-center gap-1 md:flex-row md:gap-12 text-right md:text-left">
          <span>A product?</span>
          <span>Or just a crazy idea?</span>
        </div>
      </div>
    </div>
  </div>
);
});

export default TalkCard;