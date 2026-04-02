import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import {
  Star,
  PenTool,
  Cpu,
  Headphones,
  Image as ImageIcon,
} from "lucide-react";

export default function App() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleServiceRef = useRef<HTMLHeadingElement>(null);
  const descServiceRef = useRef<HTMLParagraphElement>(null);

  // GSAP Animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Title animation
    gsap.fromTo(
      titleServiceRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      },
    );

    // Description animation
    gsap.fromTo(
      descServiceRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === sectionRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  const features = [
    {
      title: "Phát triển chiến lược",
      desc: "Định hướng giải pháp công nghệ tối ưu.",
      icon: <Star className="text-[var(--accent)]" size={24} />,
    },
    {
      title: "Thiết kế UI/UX",
      desc: "Giao diện hiện đại, tinh tế, mượt mà.",
      icon: <PenTool className="text-[var(--accent)]" size={24} />,
    },
    {
      title: "Giải pháp công nghệ",
      desc: "Xây dựng hệ thống tối ưu hiệu suất vận hành.",
      icon: <Cpu className="text-[var(--accent)]" size={24} />,
    },
    {
      title: "Hỗ trợ 24/7",
      desc: "Luôn đồng hành và giải quyết vấn đề cùng bạn.",
      icon: <Headphones className="text-[var(--accent)]" size={24} />,
    },
  ];

  return (
    <div className=" min-h-screen font-sans text-[var(--text-primary)]">
      {/* --- MAIN SECTION BẮT ĐẦU TỪ ĐÂY --- */}
      <section
        ref={sectionRef}
        className="relative py-24 md:py-32 overflow-hidden px-[var(--mobile-pad)] md:px-0"
      >
        {/* Background Ambient Glow (Gradient mờ làm nền) */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[var(--accent)] opacity-[0.07] blur-[150px] rounded-full -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#7b3fe4] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[var(--max-width)] mx-auto relative z-10">
          {/* Header / Title */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-15%" }}
            className="text-center mb-16 md:mb-24"
          >
            <h2
              ref={titleServiceRef}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              style={{ opacity: 0 }}
            >
              <span className="uppercase bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] bg-clip-text text-transparent">
                Dịch vụ chuyên nghiệp
              </span>
            </h2>
            <div className="w-20 h-1 bg-[var(--gradient-primary)] mx-auto rounded-full mb-6"></div>
            <p
              ref={descServiceRef}
              className="text-[var(--text-secondary)] max-w-2xl mx-auto text-base md:text-lg"
              style={{ opacity: 0 }}
            >
              Sáng tạo không giới hạn, thực thi bằng sự chuẩn xác. Chúng tôi
              mang đến những giải pháp công nghệ dẫn đầu xu hướng.
            </p>
          </motion.div>

          {/* Grid Layout: Ảnh bên trái, Text bên phải (Xếp dọc trên mobile) */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            {/* Left Side: Image / Artwork */}
            <motion.div
              initial={{ opacity: 0, x: -120 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true, margin: "-20%" }}
              className="w-full md:w-1/2 relative group"
            >
              {/* Hiệu ứng Glow bọc ngoài khung ảnh */}
              <div className="absolute -inset-1 bg-[var(--gradient-primary)] rounded-[var(--radius-card)] blur-lg opacity-30 group-hover:opacity-60 transition duration-700"></div>

              {/* Box chứa ảnh (Glassmorphism) - Ôm sát ảnh, bo góc, center */}
              {/* Wrapper div ôm sát ảnh */}
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                {/* Gradient overlay */}

                {/* Image với kích thước auto, bo góc */}
                <Image
                  src="/images/BM_Agency.png"
                  alt="Dịch vụ chuyên nghiệp"
                  width={800}
                  height={600}
                  className="object-contain rounded-xl max-w-full h-auto"
                  sizes="(max-width: 100%) 90vw, 400px"
                  quality={90}
                />
              </div>
            </motion.div>

            {/* Right Side: 4 Features Cards */}
            <div className="w-full md:w-1/2 flex flex-col gap-4 justify-center">
              {features.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 120 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.2,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true, margin: "-25%" }}
                  className="glass-card p-6 md:p-8 rounded-[var(--radius-card)] flex flex-row items-start gap-5 transition-all duration-300"
                >
                  {/* Icon Box */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg md:text-xl font-semibold text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
