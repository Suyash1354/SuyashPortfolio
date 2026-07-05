import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import NoiseGrain from "../Componets/NoiseGrain";
import Projects from "./Projects";

gsap.registerPlugin(ScrollTrigger);

const Archive = () => {
  const SectionRef = useRef(null);
  const TextRef = useRef(null);
  const BgRef = useRef(null);
  const ContainerOne = useRef(null);

  // Project refs
  const HeadingRef = useRef(null);
  const TagsRef = useRef(null);
  const DescRef = useRef(null);
  const ImageRef = useRef(null);

  const isMobile = window.innerWidth < 768;

  const textScale = isMobile ? 220 : 100;
  const textX = isMobile ? 200 : -60;

 useGSAP(
  () => {
    gsap.set(TextRef.current, {
      scale: 1,
    });

    // Initial state of project content
    gsap.set([HeadingRef.current, TagsRef.current, DescRef.current], {
      opacity: 0,
      y: 50,
      filter: "blur(4px)",
    });

    gsap.set(ImageRef.current, {
      yPercent: 100,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: SectionRef.current,
        start: "top top",
        end: "+=3000",
        scrub: true,
        pin: true,
      },
    });

    // Archive Zoom
    tl.to(TextRef.current, {
      scale: textScale,
      xPercent: textX,
      ease: "power4.inOut",
      duration: 10,
    });

    tl.to(
      BgRef.current,
      {
        scale: 4,
        xPercent: 2,
        ease: "power4.inOut",
        duration: 10,
      },
      "<"
    );

    // Fade out the whole archive layer
    tl.to(
      ContainerOne.current,
      {
        autoAlpha: 0,
        duration: 8,
        ease: "power4.inOut",
      },
      "<3"
    );

    // Reveal project text
    tl.to(
      [HeadingRef.current, TagsRef.current, DescRef.current],
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger: 0.2,
        duration: 6,
        ease: "power3.out",
      },
      "<5"
    );

    // Reveal project image
    tl.to(
      ImageRef.current,
      {
        yPercent: 0,
        duration: 6,
        ease: "power4.out",
      },
      "<0.2"
    );
  },
  { scope: SectionRef }
);  
  return (
    <section
      ref={SectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Project Behind */}
      <div className="absolute inset-0 z-0">
        <Projects
          headingRef={HeadingRef}
          tagsRef={TagsRef}
          descRef={DescRef}
          imageRef={ImageRef}
        />
      </div>

      {/* Archive */}
      <div
        ref={ContainerOne}
        className="relative w-full h-screen z-10 bg-[#DB6507]"
      >
        <div className="absolute inset-0">
          <img
            ref={BgRef}
            className="w-full h-full object-cover"
            src="/Images/Archive/Archive.webp"
            alt=""
          />
        </div>

        <div
          ref={TextRef}
          className="relative z-10 w-full h-full text-white flex flex-col"
        >
          <div className="w-full h-[14%] flex justify-center items-end">
            <h1 className="font-[SubHeading] lg:text-[1vw] md:text-[2.5vw] text-[3vw]">
              ARCHIVE // 003
            </h1>
          </div>

          <div className="w-full h-[40%] flex relative items-end font-[Heading] lg:text-[8vw] text-[10vw] uppercase">
            <h1 className="absolute lg:left-130 md:left-60 left-30">My</h1>

            <h1 className="absolute lg:right-105 md:right-60 right-30">
              Kinda
            </h1>
          </div>

          <div className="w-full flex justify-center">
            <h1 className="font-[Heading] lg:text-[16vw] md:text-[28vw] text-[26vw] uppercase lg:leading-45 md:leading-40 leading-18">
              Trouble
            </h1>
          </div>
        </div>
      </div>

      <NoiseGrain
        opacity={0.2}
        blendMode="overlay"
        size={1.5}
        type="film"
        contrast={150}
        brightness={100}
      />
    </section>
  );
};

export default Archive;