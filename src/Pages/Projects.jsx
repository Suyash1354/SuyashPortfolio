import React, { useState, useRef } from "react";
import gsap from "gsap";

const projects = [
  {
    title: "Breaking Bad",
    subheading:
      "Created an immersive storytelling website with cinematic scroll-driven animations and seamless scene transitions inspired by Breaking Bad.",
    image: "/Images/Projects/breakingbad.webp",
    link: "https://breakingbadshow.netlify.app",
  },
  {
    title: "Tapri",
    subheading:
      "Built a playful, animation-driven website featuring SVG path animations, scroll-triggered interactions, bold typography, and smooth micro-interactions.",
    image: "/Images/Projects/tapri.webp",
    link: "https://vadapavtapari.netlify.app",
  },
  {
    title: "Annie Bloom",
    subheading:
      "Designed an interactive music portfolio featuring animated layouts, smooth transitions, and typography-focused UI inspired by modern creative websites.",
    image: "/Images/Projects/anniebloom.webp",
    link: "https://annebloom.netlify.app",
  },
  {
    title: "Noir Denim",
    subheading:
      "Created a fashion-inspired brand website featuring editorial layouts, smooth animations, and visually engaging product storytelling.",
    image: "/Images/Projects/noiredenim.webp",
    link: "https://noiredenim.netlify.app",
  },
  {
    title: "AOT-SAGA",
    subheading:
      "Created an immersive storytelling website inspired by Attack on Titan, featuring cinematic scroll-driven animations, seamless scene transitions, and interactive storytelling.",
    image: "/Images/Projects/aotsaga.webp",
    link: "https://aotsaga.netlify.app",
  },
  {
    title: "Fracture Store",
    subheading:
      "Built a frontend-only hackathon project with animated product reveals, interactive navigation, and a modern sci-fi shopping experience.",
    image: "/Images/Projects/fracturestore.webp",
    link: "https://fracturestore.netlify.app",
  },
];

const Projects = ({ headingRef, tagsRef, descRef, imageRef }) => {
  const [currentProject, setcurrentProject] = useState(projects[0]);
  const innerImageRef = useRef(null);
  const isTransitioning = useRef(false);

  const handleProjectChange = (project) => {
    if (project.title === currentProject.title || isTransitioning.current)
      return;

    isTransitioning.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning.current = false;
      },
    });

    tl.to([headingRef.current, descRef.current], {
      opacity: 0,
      y: -20,
      filter: "blur(4px)",
      duration: 0.25,
      ease: "power2.in",
    });

    tl.to(
      imageRef.current,
      {
        scale: 0.95,
        opacity: 0.3,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          setcurrentProject(project);
        },
      },
      "<",
    );

    tl.to([headingRef.current, descRef.current], {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: 0.4,
      ease: "power2.out",
    });

    tl.to(
      imageRef.current,
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "back.out(1.2)",
      },
      "<",
    );
  };

  return (
    <section className="w-full h-screen relative z-0">
      <div className="w-full h-screen bg-[#DB6507] overflow-hidden flex flex-col">
        <div className="px-10 pt-10 pb-6">
          <h1
            ref={headingRef}
            className="font-[Heading] text-white leading-[0.85] text-[12vw] md:text-[9vw] uppercase"
          >
            {currentProject.title}
          </h1>

          <div
            ref={tagsRef}
            className="grid grid-cols-2 gap-3 mt-8 md:flex md:flex-wrap md:items-center"
          >
            {projects.map((project) => (
              <span
                key={project.title}
                onClick={() => handleProjectChange(project)}
                className={`w-fit cursor-pointer font-[SubHeading] text-[10px] md:text-xs tracking-wide border rounded-full px-3 py-1 md:px-4 md:py-1.5 transition-colors duration-300 ${
                  currentProject.title === project.title
                    ? "bg-white text-[#DB6507] border-white"
                    : "text-white border-white/70 hover:bg-white/10"
                }`}
              >
                {project.title}
              </span>
            ))}
          </div>

          <p
            ref={descRef}
            className="font-[SubHeading] text-sm text-white/90 mt-6 max-w-[340px] leading-relaxed"
          >
            {currentProject.subheading}
          </p>
        </div>

        <a
          href={currentProject.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex-1 w-full block cursor-pointer"
        >
          <div
            ref={imageRef}
            className="w-full h-full rounded-t-[32px] overflow-hidden bg-black/20"
          >
            <img
              src={currentProject.image}
              alt={currentProject.title}
              className="w-full h-full object-cover origin-center"
            />
            <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Projects;