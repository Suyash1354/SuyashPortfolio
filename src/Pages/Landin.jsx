import React, { useRef } from "react";
import NoiseGrain from "../Componets/NoiseGrain";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import LiquidBackground from "../Componets/LiquidBackground";
import MenuCard from "../Componets/MenuCard";
import TalkCard from "../Componets/TalkCard";

gsap.registerPlugin(useGSAP, SplitText);

// 1. Accept the isLoaded prop from App.jsx
const Landin = ({ isLoaded }) => {
  const SectionRef = useRef(null);
  const TopLineRef = useRef(null);
  const BottomLineRef = useRef(null);
  const TopCenterRef = useRef(null);
  const BottomCenterRef = useRef(null);
  const HeadingRef = useRef(null);
  const BottomInfoRef = useRef(null);
  const SuyashRef = useRef(null);
  const FirstClipRef = useRef(null);
  const SecondClipRef = useRef(null);

  useGSAP(
    () => {
      // 2. Stop execution if the loader hasn't completed yet
      if (!isLoaded) return;

      gsap.set(TopCenterRef.current, { borderRadius: "32px" });

      const tl = gsap.timeline();

      tl.from(TopLineRef.current, {
        x: "100%",
        duration: 2,
        ease: "power3.out",
      });

      tl.from(
        BottomLineRef.current,
        {
          x: "-100%",
          duration: 2,
          ease: "power3.out",
        },
        "<",
      );

      tl.from(
        TopCenterRef.current,
        {
          y: "-50",
          duration: 1,
          ease: "power3.out",
        },
        "<1.3",
      );

      tl.from(
        BottomCenterRef.current,
        {
          y: "50",
          duration: 1,
          ease: "power3.out",
        },
        "<",
      );

      tl.from([HeadingRef.current, BottomInfoRef.current], {
        opacity: 0,
        filter: "blur(5px)",
        duration: 2,
        ease: "power3.out",
        stagger: 0.5,
      });

      const split = new SplitText(SuyashRef.current, {
        type: "chars",
      });

      tl.from(
        split.chars,
        {
          opacity: 0,
          y: 50,
          filter: "blur(10px)",
          duration: 1,
          stagger: 0.05, // Tip: Adjusted down from 0.5 so individual letters roll in fluidly
          ease: "expo.out(2)",
        },
        "<",
      );

      tl.to(
        [FirstClipRef.current, SecondClipRef.current],
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1,
          ease: "expo.out",
          stagger: 0.5,
        },
        "<1.5", // Tip: Adjusted timeline offset slightly so clipPaths don't wait too long after letters start animating
      );
    },
    { scope: SectionRef, dependencies: [isLoaded] }, // 3. Pass isLoaded as a dependency to re-run hook when state flips
  );

  return (
    <section ref={SectionRef} className="w-full h-screen">
      <div className="MAIN w-full h-screen relative">
        <NoiseGrain
          opacity={0.2}
          blendMode="overlay"
          size={1.5}
          type="film"
          contrast={150}
          brightness={100}
        />
        <div className="BG overflow-hidden z-0">
          <LiquidBackground
            imageSrc="Images/Bg1.webp"
            className="lg:w-full lg:h-screen w-full h-screen"
          />
        </div>

        {/* 4. Keep content invisible until ready to prevent flash of unstyled layout (FOUC) */}
        <div className={`CONTENT w-full h-screen absolute inset-0 overflow-hidden transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="UPPEER-SECTION w-full h-[50%] ">
            <div className="TopLine-Container">
              <div ref={TopLineRef} className="TOP-LINE flex justify-end">
                <div className="bg-white w-[50%] h-2"></div>
              </div>

              <div className="TOP-CENTER  absolute -top-4 left-1/2 cursor-pointer">
                <MenuCard ref={TopCenterRef} />
              </div>
            </div>

            <div className=" ABOVE lg:block ">
              <div className="  w-full  flex justify-center relative   ">
                <div
                  ref={FirstClipRef}
                  style={{
                    clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
                  }}
                  className=" absolute lg:w-70 lg:h-12 md:w-60 md:h-10 w-45 bg-white lg:top-55 lg:translate-x-50 lg:-rotate-12 top-80 md:top-95 mix-blend-soft-light flex justify-center items-center"
                >
                  <h1 className="text-black font-[Phonk] lg:text-[1vw]">
                    I KNOW STUFF
                  </h1>
                </div>

                <div
                  ref={SecondClipRef}
                  style={{
                    clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)",
                  }}
                  className=" absolute lg:w-70 lg:h-12 md:w-60 md:h-10 w-45 bg-white lg:top-85 lg:translate-x-60 lg:-rotate-12 top-90 md:top-110 mix-blend-soft-light flex justify-center items-center"
                >
                  <h1 className="text-black font-[Phonk] lg:text-[1vw]">
                    THAT AI DONT
                  </h1>
                </div>
              </div>
            </div>

            <div
              ref={HeadingRef}
              className="HEADING flex flex-col md:flex-col lg:flex-row lg:justify-between px-8 pt-12 gap-8"
            >
              <h1 className="self-start lg:self-auto lg:text-[1.2vw] text-[3.2vw] md:text-[2.5vw] font-[IntegralCF] italic uppercase text-[#EDB03A] flex flex-col">
                <span>Didn't plan on becoming a creative.</span>
                <span> bored with ordinary.</span>
                <span>Now I make things people stick around for.</span>
              </h1>

              <h1 className="self-end lg:self-auto flex flex-col text-center lg:text-center lg:text-[2vw] text-[4vw] md:text-[3.5vw] font-[IntegralCF] uppercase lg:text-white text-white  lg:mix-blend-soft-light lg:opacity-100 opacity-80">
                <span>Folks like</span>
                <span>to talk.</span>
                <span>I like</span>
                <span>to finish.</span>
              </h1>
            </div>
          </div>

          <div className="BOTTOM-SECTION w-full h-[50%]  flex flex-col justify-end">
            <div className="HEADING flex  md:flex-col lg:flex-row lg:justify-between px-8  items-end">
              {/* Left Side */}
              <h1
                ref={SuyashRef}
                className="self-start lg:self-auto font-[Heading] uppercase text-white lg:text-[14vw] text-[22vw] leading-none h-60"
              >
                SUYASH
              </h1>

              {/* Right Side */}
              <h1
                ref={BottomInfoRef}
                className="self-end lg:self-auto flex flex-col items-start   text-white uppercase leading-none pb-8"
              >
                <span className="font-[SubHeading] lg:text-[0.8vw] text-[3vw]">
                  ARCHIVE // 001
                </span>

                <span className="font-[SubHeading] lg:text-[0.8vw] text-[3vw]">
                  SERGIO FX
                </span>

                <span className="font-[SubHeading] lg:text-[0.8vw] text-[3vw]">
                  CREATIVE DEVELOPER
                </span>
              </h1>
            </div>
            <div className="TopLine-Container">
              <div ref={BottomLineRef} className="TOP-LINE ">
                <div className="bg-white w-[50%] h-2"></div>
              </div>

              <div className="TOP-CENTER  absolute -bottom-4 right-1/2 cursor-pointer">
                <TalkCard ref={BottomCenterRef} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landin;