import React from "react";

const RaiseHell = () => {
  return (
    <section className="w-full h-screen">
      <div className="CONTAINER w-full h-screen">
        
        <div className="w-full h-[60%] bg-[#DB6507] text-white">
          <div className="ColContainer w-full h-full flex flex-col lg:gap-8 md:gap-10 gap-16 ">
            <div className="FirstCol w-full flex justify-between lg:text-[1vw] md:text-[2.5vw] text-[3vw] font-[SubHeading]  p-8 ">
              <div className="flex flex-col gap-2">
                <h1>Storytelling</h1>
                <h1>Product Stories</h1>
              </div>
              <div className="flex flex-col gap-2">
                <h1>Brand Worlds</h1>
                <h1>Personal Legends</h1>
              </div>
              
            </div>

            <div className="SecondCol flex w-full h-fit justify-between lg:px-40 md:px-20 px-10 items-center">
                <img className="lg:w-18 lg:h-18 md:w-12 md:h-12 w-10 h-10 " src="/Images/drowning.png" alt="" />
                <h1 className=" font-[SubHeading] lg:text-[1vw] md:text-[2.5vw] text-[3vw] ">ARCHIVE // 002</h1>
                <img className="lg:w-18 lg:h-18 md:w-12 md:h-12 w-10 h-10 -scale-x-100" src="/Images/drowning.png" alt="" />
              </div>
            
            <div className="ThirdCol w-full h-full flex flex-col items-center justify-end ">
              <h1 className="font-[SubHeading] leading-none lg:mb-18 md:mb-0 md:text-[2vw] lg:text-[1vw] text-[3vw]  text-black">Some Cages Don't Have Bars.</h1>
              <h1 className="font-[Heading] uppercase lg:text-[12vw] text-[18vw] lg:leading-40">Choose Trouble</h1>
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

        <div className="FloatingImg w-full h-screen absolute inset-0">
          <img src="" alt="" />
        </div>
      </div>
    </section>
  );
};

export default RaiseHell;
