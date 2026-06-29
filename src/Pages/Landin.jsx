import React from "react";

const Landin = () => {
  return (
    <section className="w-full h-screen">
      <div className="MAIN w-full h-screen relative">
        <div className="BG overflow-hidden z-0">
          <img
            className="lg:w-full lg:h-screen w-full h-screen object-cover"
            src="Images/Bg1.png"
            alt=""
          />
        </div>

        <div className="Text absolute w-full h-screen inset-0 text-white flex justify-between">
          <div className="UpperSection w-full h-screen flex  justify-between">
            <div className="Heading relative w-fit  flex flex-col leading-24  lg:mt-28 md:mt-26 mt-8">
            <h1 className="lg:text-[14vw] text-[26vw]  font-[Heading]  w-fit  lg:pl-8 pl-4  ">
              SUYASH
            </h1>
            <h2 className=" absolute lg:top-24 lg:right-0 top-12 right-0 md:top-22 font-[SubHeading] lg:text-[1vw] text-[4vw] md:text-[2.5vw]">
              Creative Dev
            </h2>
          </div>

          <div className=" SubHeading w-80 flex justify-center pt-80">
            <h1 className="font-[SubHeading1] text-[2vw] uppercase flex flex-col text-center gap-2">
              <span className=" ">I've got a plan.</span>
              <span>To turn the chaos into order.</span>
            </h1>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Landin;
