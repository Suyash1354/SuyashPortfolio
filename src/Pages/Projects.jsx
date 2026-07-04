import React from "react";

const Projects = ({
  headingRef,
  tagsRef,
  descRef,
  imageRef,
}) => {
  return (
    <section className="w-full h-screen relative z-0">
      <div className="w-full h-screen bg-[#DB6507] overflow-hidden flex flex-col">

        <div className="px-10 pt-10 pb-6">

          <h1
            ref={headingRef}
            className="font-[Heading] text-white leading-[0.85] text-[9vw] uppercase"
          >
            Breaking Bad
          </h1>

          <div
            ref={tagsRef}
            className="grid grid-cols-2 gap-3 mt-8 md:flex md:flex-wrap md:items-center"
          >
            {[
              "BRANDING",
              "WEB DESIGN",
              "MOTION",
              "ART DIRECTION",
            ].map((label) => (
              <span
                key={label}
                className="w-fit font-[SubHeading] text-xs text-white tracking-wide border border-white/70 rounded-full px-4 py-1.5"
              >
                {label}
              </span>
            ))}
          </div>

          <p
            ref={descRef}
            className="font-[SubHeading] text-sm text-white/90 mt-6 max-w-[340px] leading-relaxed"
          >
            Branding, digital design & web experiences for ambitious
            companies. Based in Amsterdam, working worldwide.
          </p>
        </div>

        <div
          ref={imageRef}
          className="relative flex-1 w-full rounded-t-[32px] overflow-hidden"
        >
          <img
            src="/Images/Projects/breakingbad.png"
            alt="Breaking Bad"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>
    </section>
  );
};

export default Projects;