"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { horizontalLoop } from "../app/helpers/horizontalLoop.js";

const VoCucSlides: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const boxesArr = [
    "WEB DESIGN",
    "SEO",
    "CONTENT MARKETING",
    "SOCIAL MEDIA",
    "EMAIL MARKETING",
    "ANALYTICS",
    "BRANDING",
    "WEB DEVELOPMENT",
    "GRAPHIC DESIGN",
  ];
  useGSAP(
    () => {
      const boxes = gsap.utils.toArray(".box");
      horizontalLoop(boxes, { repeat: -1 });
    },
    {
      scope: containerRef,
    },
  );
  return (
    <div className="text-center flex justify-center items-center absolute bottom-0 left-0 w-full h-[20vh] overflow-hidden">
      <div
        className="w-full relative flex items-center overflow-hidden"
        ref={containerRef}
      >
        {boxesArr.map((el) => (
          <div
            key={`box-${boxesArr.indexOf(el)}`}
            className="flex items-center justify-center w-fit mx-[20px] p-0 relative flex-shrink-0 cursor-pointer box"
          >
            <span className="opacity-40 hover:opacity-100 transition-opacity duration-300 text-[6vw] leading-[0.85] font-black font-display text-white uppercase tracking-tighter mix-blend-difference">
              - {el}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VoCucSlides;
