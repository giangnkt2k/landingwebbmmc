"use client";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Folder } from "lucide-react";

// import { BubblesOnBackground } from "@/components";
const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const titleLineRef = useRef(null);
  const triggerRef = useRef(null);
  const horizontalRef = useRef(null);

  //   Project Images
  const projectImages = [
    {
      id: 1,
      title: "Quà Tặng Đỗ Gia",
      image: "/images/project1.png",
    },
    {
      id: 2,
      title: "DohaFood",
      image: "/images/project2.png",
    },
    {
      id: 3,
      title: "Dongfeng car",
      image: "/images/project3.png",
    },
    {
      id: 4,
      title: "Portfolio Website",
      image: "/images/project4.png",
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      },
    );

    gsap.fromTo(
      titleLineRef.current,
      { width: 0, opacity: 0 },
      {
        width: "100%",
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      },
    );
    // triggerRef animation
    gsap.fromTo(
      triggerRef.current,
      { y: 100, rotationX: 20, opacity: 0 },
      {
        y: 0,
        rotationX: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      },
    );
    // paralaxx
    gsap.fromTo(
      sectionRef.current,
      { backgroundPosition: "50% 0%" },
      {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    // horizontal Scrolling animation
    const horizontalScroll = gsap.to(".panel", {
      xPercent: -100 * (projectImages.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: () => `+=${horizontalRef.current.offsetWidth}`,
        pin: true,
        scrub: 1,
        snap: {
          snapTo: 1 / (projectImages.length - 1),
          duration: { main: 0.2, max: 0.3 },
          delay: 0.1,
        },
        invalidateOnRefresh: true,
      },
    });

    // Image animation
    const panels = gsap.utils.toArray(".panel");
    panels.forEach((panel, i) => {
      const image = panel.querySelector(".project-image");
      const title = panel.querySelector(".project-title");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          containerAnimation: horizontalScroll,
          start: "left right",
          end: "right left",
          scrub: true,
        },
      });

      //   Image scale animation
      tl.fromTo(
        image,
        { scale: 0, rotate: -20 },
        { scale: 1, rotate: 1, duration: 0.5 },
      );

      if (title) {
        tl.fromTo(title, { y: 30 }, { y: -100, duration: 0.3 }, 0.2);
      }
    });
  }, [projectImages.length]);
  return (
    <section
      ref={sectionRef}
      id="horizaontal-section"
      className="relative py-20 overflow-hidden"
    >
      {/* <BubblesOnBackground /> */}
      {/* Title */}
      <div className="container mx-auto px-4 mb-16 realative z-10">
        <h2
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-white mb-4 text-center"
        >
          DỰ ÁN TIÊU BIỂU
        </h2>
        <div
          ref={titleLineRef}
          className="w-0 h-1 mx-auto opacity-0"
          style={{
            backgroundImage: "var(--gradient-primary)",
          }}
        ></div>
      </div>
      {/* Content */}
      <div ref={triggerRef} className="overflow-hidden opacity-0">
        <div
          ref={horizontalRef}
          className="horizontal-section flex md:w-[400%] w-[420%]"
        >
          {projectImages.map((project) => (
            <div
              key={project.id}
              className="panel relative flex items-center justify-center"
            >
              <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p-8 md:p-12 bg-#f6f6f6">
                <img
                  className="project-image max-w-full max-h-full rounded-2xl object-cover shadow-lg "
                  src={project.image}
                  alt="Project Image"
                />
                <h3 className="project-title flex items-center gap-3 md:text-3xl text-sm md:font-bold text-white mt-6 z-50 text-nowap hover:text-gradient-primary transition-colors duration-300 cursor-pointer">
                  {project.title}{" "}
                  <Folder className="text-[var(--accent)]" size={24} />
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
