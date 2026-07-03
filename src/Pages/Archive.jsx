import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NoiseGrain from "../Componets/NoiseGrain";
gsap.registerPlugin(ScrollTrigger);

const Archive = () => {
const SectionRef = useRef(null)
const TextRef = useRef(null)
const BgRef = useRef(null)
const ContainerOne = useRef(null)



    useGSAP(()=>{

        gsap.set(TextRef.current,{scale:1})
        

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:SectionRef.current,
                start:"top top",
                end:"+=2000",
                scrub:true,
                pin:true
            }
        })

        tl.to(TextRef.current,{

            scale:100,
            xPercent:-60,
            ease:"power4.inOut",
            duration:10

        })

        tl.to(BgRef.current,{
          scale:4.2,
          xPercent:2,
          ase:"power4.inOut",
            duration:10,
          
        },"<4")

        tl.to(BgRef.current,{
          scale:4.2,
          xPercent:2,
          ase:"power4.inOut",
            duration:10,
          
        },"<4")

        tl.to(ContainerOne.current, {
  backgroundColor: "transparent",
  duration: 10,
  ease: "power4.inOut"
}, "<");


        

    },{scope:SectionRef})
  return (
    <section ref={SectionRef} className="relative w-full h-screen overflow-hidden ">
      <NoiseGrain
          opacity={0.2}
          blendMode="overlay"
          size={1.5}
          type="film"
          contrast={150}
          brightness={100}
        />
     <div ref={ContainerOne} className="w-full h-screen bg-[#DB6507]">
       {/* Background */}
      <div className="absolute inset-0 z-0">
        <img ref={BgRef}
          className="w-full h-full object-cover"
          src="/Images/Archive/Archive.png"
          alt=""
        />
      </div>

      {/* Content */}
      <div ref={TextRef} className="relative z-10 w-full h-full text-white flex flex-col ">
        <div className="Col1 w-full h-[14%] flex justify-center items-end ">
          <h1 className="font-[SubHeading] lg:text-[1vw] md:text-[2.5vw] text-[3vw]">
            ARCHIVE // 003
          </h1>
        </div>
        <div className="Col2 w-full h-[40%] flex relative items-end font-[Heading] lg:text-[8vw] text-[10vw] uppercase">
            <h1 className=" absolute lg:left-130 md:left-60 left-30">My</h1>
            <h1 className=" absolute lg:right-105 md:right-60 right-30">Kinda</h1>
        </div>
       <div className="w-full flex justify-center">
         <h1 className="font-[Heading] lg:text-[16vw] md:text-[28vw] text-[26vw] uppercase lg:leading-45 md:leading-40 leading-18">Trouble</h1>
       </div>
      </div>
     </div>

     <div className="w-full h-full">
      <img src="" alt="" /><img src="" alt="" /><img src="" alt="" /><img src="" alt="" /><img src="" alt="" /><img src="" alt="" />
     </div>
    </section>
  );
};

export default Archive;
