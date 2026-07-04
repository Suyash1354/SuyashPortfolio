import React from "react";

// Bump this for each project section.

const Projects = () => {
  return (
    <section className="w-full h-screen relative z-0">
      <div className="Container w-full h-screen bg-[#DB6507] overflow-hidden flex flex-col">
        {/* Top section */}
        <div className="px-10 pt-10 pb-6">
          <h1 className="font-[Heading] text-white leading-[0.85] text-[9vw] uppercase">
            breaking bad
          </h1>

          <div className="grid grid-cols-2 gap-3 mt-8 md:flex md:flex-wrap md:items-center">
  {["BRANDING", "WEB DESIGN", "MOTION", "ART DIRECTION"].map((label) => (
    <span
      key={label}
      className="w-fit font-[SubHeading] text-xs text-white tracking-wide border border-white/70 rounded-full px-4 py-1.5"
    >
      {label}
    </span>
  ))}
</div>

          <p className="font-[SubHeading] text-sm text-white/90 mt-6 max-w-[340px] leading-relaxed">
            Branding, digital design &amp; web experiences for ambitious companies.
            Based in Amsterdam, working worldwide.
          </p>
        </div>

        {/* Image section */}
        <div className="relative flex-1 w-full rounded-t-[32px] overflow-hidden">
          <img
            src="/Images/Projects/breakingbad.png"
            alt="Studio N project"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>
    </section>
  );
};

export default Projects;