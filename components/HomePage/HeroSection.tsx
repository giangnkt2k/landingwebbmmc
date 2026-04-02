"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import Spline from "@splinetool/react-spline";
import { VoCucSlides } from "@/components";

const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    const split = SplitText.create([".hero-title", ".hero-text"], {
      type: "words, chars",
    });
    // Set initial states
    gsap.set([".hero-title", ".hero-subtitle", ".hero-text", ".hero-buttons"], {
      opacity: 0,
      y: 30,
    });
    // now animate the characters in a staggered fashion
    gsap.from(split.words, {
      duration: 1,
      y: 100, // animate from 100px below
      autoAlpha: 0, // fade in from opacity: 0 and visibility: hidden
      stagger: 0.05, // 0.05 seconds between each
    });
    // Animate elements in sequence
    tl.to(
      ".hero-title",
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      },
      "-=0.3",
    )
      .to(
        ".hero-subtitle",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.5",
      )
      .to(
        ".hero-text",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.3",
      )
      .to(
        ".hero-buttons",
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.2",
      );
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen bg-primary flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 text-primary relative overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
    >
      {/* Background decorative elements with BM Agency gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-10 w-32 h-32 opacity-20 rounded-full blur-xl"
          style={{ background: "var(--gradient-primary)" }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-48 h-48 opacity-15 rounded-full blur-xl"
          style={{ background: "var(--gradient-primary)" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/3 w-24 h-24 opacity-25 rounded-full blur-lg"
          style={{ background: "var(--accent)" }}
        ></div>
      </div>
      <div className="relative z-10 xl:mb-0 md:mb-[20%] mb-[40%]">
        <h1 className="hero-title text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
          BM AGENCY
        </h1>
        <div className="hero-subtitle">
          <span
            className="block text-transparent bg-clip-text mt-2 text-4xl md:text-6xl lg:text-7xl font-bold"
            style={{
              backgroundImage: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
            }}
          >
            MARKETING SOLUTIONS
          </span>
        </div>
        <p
          className="hero-text text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed mt-6 text-secondary"
          style={{ color: "var(--text-secondary)" }}
        >
          Đối tác đáng tin cậy cho doanh nghiệp SME. Chuyên về Digital
          Marketing, Website Development và Growth Solutions hiện đại.
        </p>
        <div className="hero-buttons flex flex-col sm:flex-row gap-6 justify-left">
          <a href="#services" className="button-75-primary">
            Khám Phá Dịch Vụ
          </a>
          <a href="/contact" className="button-75-secondary">
            Liên Hệ Tư Vấn
          </a>
        </div>
      </div>
      <Spline
        className="absolute xl:right-[-20%] right-0 top-[-20%] lg:top-0"
        scene="https://prod.spline.design/vAgSr7xGLKPOBFcg/scene.splinecode"
      />
      <VoCucSlides />
    </section>
  );
};

export default HeroSection;
