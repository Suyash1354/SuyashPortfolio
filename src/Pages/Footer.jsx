import React from "react";
import NoiseGrain from "../Componets/NoiseGrain";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

const Footer = () => {
  const HeadingRef = useRef(null);
  const HeadingMaskRef = useRef(null);
  const SubHeadingRef = useRef(null);
  const SectionRef = useRef(null);

  const LeftHandRef = useRef(null);
  const RightHandRef = useRef(null);

  useGSAP(() => {
    const split = SplitText.create(HeadingRef.current, {
      type: "words",
    });

    gsap.set(split.words, { yPercent: 120 });

    // 2. ScrollTrigger Timeline (For entries only)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: SectionRef.current,
        start: "top 60%",
        end: "bottom bottom",
  
      },
    });

    tl.from(SubHeadingRef.current, {
      opacity: 0,
      filter: "blur(4px)",
      ease: "power4.out",
      duration: 3,
    });

    tl.to(
      split.words,
      {
        yPercent: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      },
      "<",
    );

    tl.from(LeftHandRef.current, {
        xPercent: -50,
        duration: 2,
        ease: "power3.out",
    }, "<1");

    tl.from(RightHandRef.current, {
        xPercent: 50,
        duration: 2,
        ease: "power3.out",
    }, "<");

    gsap.to(LeftHandRef.current, {
      y: "-=15",          
      rotate: 3,          
      duration: 4.5,      
      repeat: -1,         
      yoyo: true,         
      ease: "sine.inOut"  
    });

    
    gsap.to(RightHandRef.current, {
      y: "+=12",          
      rotate: -3,         
      duration: 5,        
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    return () => split.revert();

  }, { scope: SectionRef }); 

  return (
    <section
      ref={SectionRef}
      className="w-full h-screen overflow-hidden relative"
    >
      <NoiseGrain
        opacity={0.2}
        blendMode="overlay"
        size={1.5}
        type="film"
        contrast={150}
        brightness={100}
      />
      <div className="Container w-full h-screen relative">
        <div className="TopCOl bg-[#121013] w-full lg:h-[60%] h-[80%] ">
          <div
            ref={SubHeadingRef}
            className=" lg:flex lg:flex-row lg:justify-between lg:items-start md::flex md:flex-row md:justify-between md:items-start flex flex-col items-center  text-white text-[3vw] md:text-[2.5vw] lg:text-[0.8vw] p-4 font-[SubHeading]"
          >
            <h1 className="">Thanks for sticking around.</h1>
            <h1 className="">ARCHIVE // END</h1>
            <h1 className=" flex flex-col text-right">SERGIO FX</h1>
          </div>
        </div>
        <div
          ref={HeadingMaskRef}
          className="TopCOl w-full lg:h-[40%] h-[20%] bg-[#DB6507] flex justify-center items-center overflow-hidden relative"
        >
          <h1
            ref={HeadingRef}
            className=" uppercase font-[Heading] text-[#121013] lg:text-[22vw] text-[20vw] lg:mt-24 md:mt-12 mt-4"
          >
            HELL OF A RIDE
          </h1>
        </div>
        <div className="HandImages absolute inset-0">
            <img ref={LeftHandRef} src="/Images/Footer/LeftHand.webp" alt="" className=" absolute left-0 lg:top-0  top-40 origin-left" />
            <img ref={RightHandRef} src="/Images/Footer/RightHand.webp" alt="" className=" absolute -right-2 lg:top-0  top-40 origin-right" />
        </div>
      </div>
    </section>
  );
};

export default Footer;