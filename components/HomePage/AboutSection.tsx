"use client";

import { useRef, useEffect, useMemo } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement[]>([]);

  const lisBgColor = [
    "var(--gradient-primary)",
    "var(--gradient-secondary)",
    "var(--accent)",
  ];

  // Hàm tạo số pseudo-random từ seed (deterministic) - moved outside to avoid re-creation
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  // Tạo background elements deterministic - không cần isMounted state
  const backgroundElements = useMemo(() => {
    return [...Array(10)].map((_, i) => ({
      id: `star-${i}`,
      background: lisBgColor[i % lisBgColor.length],
      width: 30 + (i % 3) * 20,
      height: 30 + (i % 3) * 20,
      top: seededRandom(i * 123 + 456) * 100, // Deterministic position
      left: seededRandom(i * 789 + 101) * 100, // Deterministic position
      opacity: 0.2 + seededRandom(i * 321 + 654) * 0.5, // Deterministic opacity
    }));
  }, []); // Chỉ tính toán một lần

  // 3. GSAP Logic - Chỉ chạy khi backgroundElements đã sẵn sàng
  useEffect(() => {
    if (backgroundElements.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Animation cho Title
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: -300,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        },
      );
      gsap.fromTo(
        introRef.current,
        { opacity: 0, y: 100, filter: "blur(10px)" },
        {
          opacity: 1,
          y: -400,
          filter: "blur(0px)",
          duration: 1.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Animation cho các ngôi sao (Stars)
      starsRef.current.forEach((star, index) => {
        if (!star) return;
        const direction = index % 2 === 0 ? 1 : -1;
        gsap.to(star, {
          x: direction * (100 + index * 20),
          y: direction * -(50 + index * 10),
          rotation: direction * 360,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert(); // Cleanup GSAP cực kỳ quan trọng trong React!
  }, [backgroundElements]);

  const addToStars = (el: HTMLDivElement | null) => {
    if (el && !starsRef.current.includes(el)) {
      starsRef.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="h-screen relative overflow-hidden bg-primary"
    >
      {/* Background stars - now deterministic, no hydration issues */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {backgroundElements.map((element) => (
          <div
            ref={addToStars}
            key={element.id}
            className="absolute rounded-full blur-lg"
            style={{
              background: element.background,
              width: `${element.width}px`,
              height: `${element.height}px`,
              top: `${element.top}%`,
              left: `${element.left}%`,
              opacity: element.opacity,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto h-full flex items-center justify-center px-4 flex-col">
        <h1
          ref={titleRef}
          className="uppercase bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] bg-clip-text text-transparent text-4xl md:text-5xl font-bold mb-6"
        >
          Về chúng tôi
        </h1>
      </div>

      <div
        ref={introRef}
        className="absolute lg:bottom-[-20rem] md:bottom-[-10rem] bottom-[-20rem] left-0 w-full flex md:flex-row flex-col justify-between lg:px-24 px-10 items-center opacity-0"
      >
        <h3 className="text-sm md:text-2xl font-bold text-white z-50 lg:max-w-[45rem] max-w-[27rem] tracking-wider md:mt-20 sm:mt-[-40rem] mt-[-32rem]">
          Chúng tôi hiểu rằng một website không chỉ là bộ mặt trực tuyến của
          doanh nghiệp mà còn là công cụ quan trọng giúp gia tăng lượt tiếp cận
          tự nhiên và thúc đẩy doanh số. BM Agency tự hào cung cấp các giải pháp
          xây dựng website toàn diện, chuyên nghiệp và tối ưu cho mọi loại hình
          doanh nghiệp.
        </h3>

        <img
          className="lg:h-[40rem] md:h-[25rem] h-[20rem] mix-blend-lighten"
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
          alt="profile-img"
        />
      </div>
    </section>
  );
};

export default AboutSection;
