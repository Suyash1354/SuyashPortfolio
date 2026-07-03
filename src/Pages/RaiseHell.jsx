import React, { useEffect, useRef } from "react";
import NoiseGrain from "../Componets/NoiseGrain";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RaiseHell = () => {
  const SectionRef = useRef(null);
  const FirstColText = useRef(null);
  const SecondRefText = useRef(null);
  const ThirdColText = useRef(null);
  const FloatingRef = useRef(null);

  const story1Ref = useRef(null);
  const story2Ref = useRef(null);

  const product1Ref = useRef(null);
  const product2Ref = useRef(null);

  const brand1Ref = useRef(null);
  const brand2Ref = useRef(null);

  const person1Ref = useRef(null);
  const person2Ref = useRef(null);

  // Refs for the hoverable heading text (scale-up effect)
  const text1Ref = useRef(null); // Storytelling
  const text2Ref = useRef(null); // Product Stories
  const text3Ref = useRef(null); // Brand Worlds
  const text4Ref = useRef(null); // Personal Legends

  useGSAP(() => {
    gsap.set(
      [
        story1Ref.current,
        story2Ref.current,
        product1Ref.current,
        product2Ref.current,
        brand1Ref.current,
        brand2Ref.current,
        person1Ref.current,
        person2Ref.current,
      ],
      {
        autoAlpha: 0,
      },
    );
  });

  const showImages = (leftImg, rightImg) => {
    gsap.killTweensOf([leftImg, rightImg]);

    gsap.fromTo(
      leftImg,
      {
        x: -400,
        autoAlpha: 0,
      },
      {
        x: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power4.out",
        overwrite: "auto",
      },
    );

    gsap.fromTo(
      rightImg,
      {
        x: 400,
        autoAlpha: 0,
      },
      {
        x: 0,
        autoAlpha: 1,
        duration: 1,
        ease: "power4.out",
        overwrite: "auto",
      },
    );
  };

  const hideImages = (leftImg, rightImg) => {
    gsap.killTweensOf([leftImg, rightImg]);

    gsap.to(leftImg, {
      x: -400,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power4.in",
      overwrite: "auto",
    });

    gsap.to(rightImg, {
      x: 400,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power4.in",
      overwrite: "auto",
    });
  };

  // Scale-up hover effect for headings
  const scaleUp = (el) => {
    gsap.killTweensOf(el);
    gsap.to(el, {
      scale: 1.15,
      duration: 0.4,
      ease: "back.out(2)",
      overwrite: "auto",
    });
  };

  const scaleDown = (el) => {
    gsap.killTweensOf(el);
    gsap.to(el, {
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: SectionRef.current,
          start: "top top",
          end: "bottom bottom",
          markers: true,
        },
      });

      tl.from([FirstColText.current, SecondRefText.current], {
        opacity: 0,
        filter: "blur(5px)",
        duration: 2,
        ease: "power3.out",
        delay: 0.5,
        pin: true,
      });

      tl.from(
        ThirdColText.current,
        {
          y: 200,
          ease: "power3.out",
          duration: 1.5,
        },
        "<",
      );

      // Floating image animation

      tl.from(
        FloatingRef.current,
        {
          yPercent: 150,
          ease: "back.out(1)",
          duration: 2,
        },
        "<0.5",
      );

      tl.to(FloatingRef.current, {
        y: -30,
        ease: "sine.inOut(4)",
        duration: 1,
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: SectionRef },
  );
  return (
    <section
      ref={SectionRef}
      className="w-full h-screen relative overflow-hidden"
    >
      <NoiseGrain
        opacity={0.2}
        blendMode="overlay"
        size={1.5}
        type="film"
        contrast={150}
        brightness={100}
      />
      <img
        ref={FloatingRef}
        src="/Images/Floating.png"
        alt="Floating decoration"
        className="absolute lg:w-[18vw] md:w-[40vw] w-[50vw] lg:bottom-20 md:bottom-30 bottom-40  left-1/2  -translate-x-1/2  object-contain z-50 pointer-events-none"
      />

      <div className="HoverImages absolute inset-0 pointer-events-none z-100 lg:block hidden">
        {/* Story 1 - Left */}
        <img
          ref={story1Ref}
          src="/Images/HoverImages/Story1.png"
          alt=""
          className="absolute -left-1 bg top-1/2 -translate-y-1/2 lg:w-fit h-screen object-contain -scale-x-100 "
        />

        {/* Story 2 - Right */}
        <img
          ref={story2Ref}
          src="/Images/HoverImages/Story2.png"
          alt=""
          className="absolute right-0 top-1/2 -translate-y-1/2 lg:w-fit h-screen object-contain "
        />

        {/* Brand 1 - Top Left */}
        <img
          ref={brand1Ref}
          src="/Images/HoverImages/Brand1.png"
          alt=""
          className="absolute top-0 left-0 w-80 h-80 rotate-120 object-contain "
        />

        {/* Brand 2 - Bottom Right */}
        <img
          ref={brand2Ref}
          src="/Images/HoverImages/Brand2.png"
          alt=""
          className="absolute bottom-0 right-0 w-80 h-80 rotate-40 object-contain "
        />

        {/* Product 1 - Top Right */}
        <img
          ref={product1Ref}
          src="/Images/HoverImages/Product1.png"
          alt=""
          className="absolute top-0 right-40 w-80 h-80 object-contain "
        />

        {/* Product 2 - Bottom Left */}
        <img
          ref={product2Ref}
          src="/Images/HoverImages/Product2.png"
          alt=""
          className="absolute bottom-0 left-40 w-80 h-80 object-contain "
        />

        {/* Person 1 - Top Center */}
        <img
          ref={person1Ref}
          src="/Images/HoverImages/Person1.png"
          alt=""
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-80 h-80 object-contain -scale-y-100"
        />

        {/* Person 2 - Bottom Center */}
        <img
          ref={person2Ref}
          src="/Images/HoverImages/Person2.png"
          alt=""
          className="absolute -bottom-0 left-1/2 -translate-x-1/2 w-80 h-80 object-contain"
        />
      </div>
      <div className="CONTAINER w-full h-screen overflow-hidden">
        <div className="w-full h-[60%] bg-[#DB6507] text-white relative overflow-hidden">
          <div className="ColContainer w-full h-full flex flex-col lg:gap-8 md:gap-10 gap-16 ">
            <div
              ref={FirstColText}
              className="FirstCol w-full flex justify-between lg:text-[1vw] md:text-[2.5vw] text-[3vw] font-[SubHeading]  p-8 "
            >
              <div className="flex flex-col gap-2 cursor-pointer">
                <h1
                  ref={text1Ref}
                  className="transform-gpu origin-left will-change-transform inline-block w-fit"
                  onMouseEnter={() => {
                    showImages(story1Ref.current, story2Ref.current);
                    scaleUp(text1Ref.current);
                  }}
                  onMouseLeave={() => {
                    hideImages(story1Ref.current, story2Ref.current);
                    scaleDown(text1Ref.current);
                  }}
                >
                  Storytelling
                </h1>
                <h1
                  ref={text2Ref}
                  className="transform-gpu origin-left will-change-transform inline-block w-fit"
                  onMouseEnter={() => {
                    showImages(product2Ref.current, product1Ref.current);
                    scaleUp(text2Ref.current);
                  }}
                  onMouseLeave={() => {
                    hideImages(product2Ref.current, product1Ref.current);
                    scaleDown(text2Ref.current);
                  }}
                >
                  Product Stories
                </h1>
              </div>
              <div className="flex flex-col gap-2 cursor-pointer">
                <h1
                  ref={text3Ref}
                  className="transform-gpu origin-right will-change-transform inline-block w-fit"
                  onMouseEnter={() => {
                    showImages(brand1Ref.current, brand2Ref.current);
                    scaleUp(text3Ref.current);
                  }}
                  onMouseLeave={() => {
                    hideImages(brand1Ref.current, brand2Ref.current);
                    scaleDown(text3Ref.current);
                  }}
                >
                  Brand Worlds
                </h1>
                <h1
                  ref={text4Ref}
                  className="transform-gpu origin-right will-change-transform inline-block w-fit"
                  onMouseEnter={() => {
                    showImages(person1Ref.current, person2Ref.current);
                    scaleUp(text4Ref.current);
                  }}
                  onMouseLeave={() => {
                    hideImages(person1Ref.current, person2Ref.current);
                    scaleDown(text4Ref.current);
                  }}
                >
                  Personal Legends
                </h1>
              </div>
            </div>

            <div
              ref={SecondRefText}
              className="SecondCol flex w-full h-fit justify-between lg:px-40 md:px-20 px-10 items-center "
            >
              <img
                className="lg:w-18 lg:h-18 md:w-12 md:h-12 w-10 h-10 "
                src="/Images/drowning.png"
                alt=""
              />
              <h1 className=" font-[SubHeading] lg:text-[1vw] md:text-[2.5vw] text-[3vw] ">
                ARCHIVE // 002
              </h1>
              <img
                className="lg:w-18 lg:h-18 md:w-12 md:h-12 w-10 h-10 -scale-x-100"
                src="/Images/drowning.png"
                alt=""
              />
            </div>

            <div className="ThirdCol w-full h-full flex flex-col items-center justify-end ">
              <h1
                ref={ThirdColText}
                className="font-[Heading] uppercase lg:text-[12vw] text-[18vw] lg:leading-40 "
              >
                Choose Trouble
              </h1>
            </div>
          </div>
        </div>
        <div className="w-full h-[40%]">
          <img
            className="w-full h-full object-center object-cover"
            src="/Images/Office.jpeg"
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default RaiseHell;