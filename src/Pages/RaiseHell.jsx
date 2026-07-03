import React, { useRef } from "react";
import NoiseGrain from "../Componets/NoiseGrain";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RaiseHell = () => {

  const SectionRef = useRef(null)
  const FirstColText = useRef(null)
  const SecondRefText = useRef(null)
  const ThirdColText = useRef(null)
  const FloatingRef = useRef(null)
  
  
  

  useGSAP(()=>{

    const tl = gsap.timeline({
      scrollTrigger:{
        trigger:SectionRef.current,
        start:"top top",
        end:"bottom bottom",
        markers:true,
    
      },
    })

    tl.from([FirstColText.current,SecondRefText.current],{
        opacity: 0,
        filter: "blur(5px)",
        duration: 2,
        ease: "power3.out",
        delay:0.5,
        pin:true
    })

    tl.from(ThirdColText.current,{
      y:200,
      ease: "power3.out",
      duration:1.5
    },"<")

    // Floating image animation 

    tl.from(FloatingRef.current,{
      yPercent:150,
      ease:"back.out(1)",
      duration:2
    },"<0.5")

      tl.to(FloatingRef.current,{
      y:-30,
      ease:"sine.inOut(4)",
      duration:1,
      repeat:-1,
      yoyo:true
    },)
  

  },{scope:SectionRef})
  return (
    <section ref={SectionRef} className="w-full h-screen relative overflow-hidden">
       <NoiseGrain
          opacity={0.2}
          blendMode="overlay"
          size={1.5}  
          type="film"
          contrast={150}
          brightness={100}
        />
      <img ref={FloatingRef}
        src="/Images/Floating.png"
        alt="Floating decoration"
        className="absolute lg:w-[18vw] md:w-[40vw] w-[50vw] lg:bottom-20 md:bottom-30 bottom-40  left-1/2  -translate-x-1/2  object-contain z-50 pointer-events-none"
      />
      <div className="CONTAINER w-full h-screen overflow-hidden">
        <div className="w-full h-[60%] bg-[#DB6507] text-white relative overflow-hidden">
          <div className="ColContainer w-full h-full flex flex-col lg:gap-8 md:gap-10 gap-16 ">
            <div ref={FirstColText} className="FirstCol w-full flex justify-between lg:text-[1vw] md:text-[2.5vw] text-[3vw] font-[SubHeading]  p-8 ">
              <div className="flex flex-col gap-2">
                <h1>Storytelling</h1>
                <h1>Product Stories</h1>
              </div>
              <div className="flex flex-col gap-2">
                <h1>Brand Worlds</h1>
                <h1>Personal Legends</h1>
              </div>
            </div>

            <div ref={SecondRefText} className="SecondCol flex w-full h-fit justify-between lg:px-40 md:px-20 px-10 items-center">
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
              
              <h1 ref={ThirdColText} className="font-[Heading] uppercase lg:text-[12vw] text-[18vw] lg:leading-40 ">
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
