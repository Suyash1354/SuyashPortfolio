import React, { forwardRef, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Observer } from "gsap/Observer";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(Observer, SplitText);

const MenuCard = forwardRef((props, ref) => {
  const textRef = useRef();
  const contentRef = useRef();
  const arrowRef = useRef();
  const isOpening = useRef(false);
  const isOpen = useRef(false);

  const charsRef = useRef([]);
  const revealObserverRef = useRef(null);
  const dragObserverRef = useRef(null);
  const targetProgress = useRef(0);
  const scrollYRef = useRef(0);
  const origRect = useRef(null); 
  const dragAccum = useRef(0);
  const arrowRevealed = useRef(false);
  const arrowBounceTween = useRef(null);
  const scrollVisible = useRef(true);
  const scrollTextRef = useRef(null);
  const hasStartedReveal = useRef(false);

  const { contextSafe } = useGSAP();

  // Split + hide chars once, on mount
  useGSAP(() => {
    const split = new SplitText(contentRef.current.querySelectorAll("span"), {
      type: "chars",
      charsClass: "char",
    });
    charsRef.current = split.chars;
    gsap.set(split.chars, { opacity: 0 });
    gsap.set(arrowRef.current, { opacity: 0, y: 12 });

    gsap.set(scrollTextRef.current, {
      opacity: 1,
      y: 0,
    });

    return () => split.revert();
  }, { scope: contentRef });

  const lockScroll = () => {
    scrollYRef.current = window.scrollY;
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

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
    gsap.to(ref.current, { y: 10, borderRadius: "0px", duration: 0.4, ease: "expo.out" });
  };

  const handleMouseLeave = () => {
    if (isOpening.current || isOpen.current) return;
    gsap.to(ref.current, { y: 0, borderRadius: "32px", duration: 0.4, ease: "expo.out" });
  };

  const killAllObservers = () => {
    revealObserverRef.current?.kill();
    dragObserverRef.current?.kill();
    revealObserverRef.current = null;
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
    gsap.set(arrowRef.current, { opacity: 0, y: 12 });

    const chars = charsRef.current;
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
        targetProgress.current = 0;
      },
    });

    tl.to(chars, {
      opacity: 0,
      stagger: 0.01,
      duration: 0.3,
      ease: "power1.in",
    });

    tl.to(
      contentRef.current,
      {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        pointerEvents: "none",
      },
      "<0.1"
    );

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
      "<0.1"
    );

    tl.to(
      textRef.current,
      {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      },
      "-=0.3"
    );

    hasStartedReveal.current = false;
    scrollVisible.current = true;

    gsap.set(scrollTextRef.current, {
      opacity: 1,
      y: 0,
    });
  });

  const revealArrow = contextSafe(() => {
    if (arrowRevealed.current) return;
    arrowRevealed.current = true;
    gsap.to(arrowRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => {
        arrowBounceTween.current = gsap.to(arrowRef.current, {
          y: -10,
          duration: 0.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      },
    });
  });

const startReveal = contextSafe(() => {
    const chars = charsRef.current;
    if (!chars.length) return;

    const revealTween = gsap.to(chars, {
      opacity: 1,
      stagger: 0.08,
      ease: "none",
      paused: true,
    });

    const smooth = { p: 0 };

    // 1. Forward reveal via wheel AND touch (Allows scrolling to reveal spans on mobile)
    revealObserverRef.current = Observer.create({
      target: window,
      type: "wheel,touch,pointer", 
      preventDefault: true,
      wheelSpeed: 1,
      onChange: (self) => {
        // 👇 REPLACE FROM HERE...
        const isTouchEvent = self.event.type.startsWith("touch") || self.event.type.startsWith("pointer");
        const normalizedDeltaY = isTouchEvent ? -self.deltaY : self.deltaY;

        targetProgress.current += normalizedDeltaY * 0.0004;
        // 👆 ...TO HERE (this replaces your old `targetProgress.current += self.deltaY * 0.0004;` line)

        targetProgress.current = gsap.utils.clamp(0, 1, targetProgress.current);

        if (targetProgress.current > 0.02 && scrollVisible.current) {
          scrollVisible.current = false;
          gsap.to(scrollTextRef.current, {
            opacity: 0,
            y: -10,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true,
          });
        }

        if (targetProgress.current <= 0.02 && !scrollVisible.current) {
          scrollVisible.current = true;
          gsap.to(scrollTextRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true,
          });
        }

       gsap.to(smooth, {
          p: targetProgress.current,
          duration: 0.9,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => {
            revealTween.progress(smooth.p);
            // Reveal arrow earlier — once mostly scrolled through, not just at 100%
            if (smooth.p > 0.7 && !arrowRevealed.current) {
              revealArrow();
            }
          },
          onComplete: () => {
            if (targetProgress.current >= 1) {
              revealObserverRef.current?.disable();
            }
          },
        });
      },
    });

    // Detect if device supports physical touch inputs 
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    // 2. Drag-to-close: ONLY initialized on Desktop (Non-touch devices)
    if (!isTouchDevice) {
      dragObserverRef.current = Observer.create({
        target: window,
        type: "pointer", 
        dragMinimum: 2,
        onPress: () => {
          dragAccum.current = 0;
        },
        onDrag: (self) => {
          if (self.deltaY < 0) {
            dragAccum.current += -self.deltaY;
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
    <section className="w-full flex justify-center items-start left-0 right-0 z-[9998]">
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={scaleUp}
        className="bg-white cursor-pointer flex items-center lg:w-34 lg:h-12 w-30 h-10 md:w-34 md:h-12 justify-center rounded-full select-none relative overflow-hidden"
      >
        <h1 ref={textRef} className="uppercase font-[IntegralCF] text-[13px] pt-4">
          Menu
        </h1>

        <div
          ref={contentRef}
          className="absolute inset-0 w-full h-full text-black flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p
            ref={scrollTextRef}
            className="absolute uppercase tracking-[0.5em] text-[11px] font-[SubHeading]"
          >
            SCROLL
          </p>

          <h1 className="font-[Heading] flex flex-col gap-1 uppercase lg:text-[4vw] md:text-[4vw] text-[5vw]">
            <span>A menu?</span>
            <span>Yeah, I could've given you one.</span>
            <span>But that would've made things way too easy</span>
            <span>Some places deserve more than a quick click.</span>
            <span>This one's meant to be explored.</span>
            <span>Go ahead.</span>
            <span className="lg:block hidden">Drag the page up.</span>
          </h1>

          <img
            ref={arrowRef}
            className="lg:w-10 lg:h-10 w-8 h-8 md:w-10 md:h-10 cursor-pointer pointer-events-auto"
            src="/arrowup.svg"
            alt="Close Menu Arrow"
            onClick={(e) => {
              e.stopPropagation(); // Stops scaleUp container click from instantly refiring
              closeMenu();
            }}
          />
        </div>
      </div>
    </section>
  );
});

export default MenuCard;