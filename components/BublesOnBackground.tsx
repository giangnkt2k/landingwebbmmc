"use client";

import { useRef, useEffect, useMemo, useState } from "react";

const BubblesOnBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement[]>([]);
  const [isClient, setIsClient] = useState(false);

  // Set client-side flag để tránh hydration mismatch
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Static background elements với unique properties (không cần tính toán phức tạp)
  const backgroundElements = useMemo(
    () => [
      // Ngôi sao 1 - Large primary
      {
        id: "star-1",
        background: "var(--gradient-primary)",
        width: 55,
        height: 55,
        initialTop: 15,
        initialLeft: 8,
        opacity: 0.6,
        speed: 0.015,
        amplitude: 45,
        frequency: 0.4,
        direction: 1,
        phaseOffset: 0,
        parallaxFactor: 0.3,
        blur: "blur-xl",
      },
      // Ngôi sao 2 - Medium secondary
      {
        id: "star-2",
        background: "var(--gradient-secondary)",
        width: 40,
        height: 40,
        initialTop: 65,
        initialLeft: 85,
        opacity: 0.45,
        speed: 0.022,
        amplitude: 60,
        frequency: 0.6,
        direction: -1,
        phaseOffset: 1.2,
        parallaxFactor: 0.5,
        blur: "blur-lg",
      },
      // Ngôi sao 3 - Small accent
      {
        id: "star-3",
        background: "var(--accent)",
        width: 30,
        height: 30,
        initialTop: 25,
        initialLeft: 70,
        opacity: 0.7,
        speed: 0.018,
        amplitude: 35,
        frequency: 0.8,
        direction: 1,
        phaseOffset: 2.1,
        parallaxFactor: 0.4,
        blur: "blur-xl",
      },
      // Ngôi sao 4 - Medium primary
      {
        id: "star-4",
        background: "var(--gradient-primary)",
        width: 42,
        height: 42,
        initialTop: 80,
        initialLeft: 15,
        opacity: 0.35,
        speed: 0.012,
        amplitude: 70,
        frequency: 0.3,
        direction: -1,
        phaseOffset: 3.8,
        parallaxFactor: 0.6,
        blur: "blur-lg",
      },
      // Ngôi sao 5 - Large secondary
      {
        id: "star-5",
        background: "var(--gradient-secondary)",
        width: 48,
        height: 48,
        initialTop: 45,
        initialLeft: 45,
        opacity: 0.55,
        speed: 0.025,
        amplitude: 50,
        frequency: 0.7,
        direction: 1,
        phaseOffset: 0.9,
        parallaxFactor: 0.35,
        blur: "blur-xl",
      },
      // Ngôi sao 6 - Small accent
      {
        id: "star-6",
        background: "var(--accent)",
        width: 28,
        height: 28,
        initialTop: 10,
        initialLeft: 90,
        opacity: 0.65,
        speed: 0.02,
        amplitude: 40,
        frequency: 0.5,
        direction: -1,
        phaseOffset: 4.2,
        parallaxFactor: 0.45,
        blur: "blur-xl",
      },
      // Ngôi sao 7 - Medium primary
      {
        id: "star-7",
        background: "var(--gradient-primary)",
        width: 38,
        height: 38,
        initialTop: 90,
        initialLeft: 60,
        opacity: 0.4,
        speed: 0.016,
        amplitude: 55,
        frequency: 0.9,
        direction: 1,
        phaseOffset: 1.7,
        parallaxFactor: 0.55,
        blur: "blur-lg",
      },
      // Ngôi sao 8 - Large accent
      {
        id: "star-8",
        background: "var(--accent)",
        width: 52,
        height: 52,
        initialTop: 35,
        initialLeft: 25,
        opacity: 0.5,
        speed: 0.014,
        amplitude: 65,
        frequency: 0.4,
        direction: -1,
        phaseOffset: 2.8,
        parallaxFactor: 0.25,
        blur: "blur-xl",
      },
      // Ngôi sao 9 - Small secondary
      {
        id: "star-9",
        background: "var(--gradient-secondary)",
        width: 32,
        height: 32,
        initialTop: 70,
        initialLeft: 10,
        opacity: 0.6,
        speed: 0.023,
        amplitude: 45,
        frequency: 0.6,
        direction: 1,
        phaseOffset: 5.1,
        parallaxFactor: 0.4,
        blur: "blur-xl",
      },
      // Ngôi sao 10 - Medium accent
      {
        id: "star-10",
        background: "var(--accent)",
        width: 45,
        height: 45,
        initialTop: 20,
        initialLeft: 50,
        opacity: 0.45,
        speed: 0.019,
        amplitude: 58,
        frequency: 0.7,
        direction: -1,
        phaseOffset: 0.3,
        parallaxFactor: 0.5,
        blur: "blur-xl",
      },
      // Ngôi sao 11 - Large secondary
      {
        id: "star-11",
        background: "var(--gradient-secondary)",
        width: 50,
        height: 50,
        initialTop: 85,
        initialLeft: 80,
        opacity: 0.38,
        speed: 0.017,
        amplitude: 48,
        frequency: 0.5,
        direction: 1,
        phaseOffset: 3.5,
        parallaxFactor: 0.3,
        blur: "blur-lg",
      },
      // Ngôi sao 12 - Small primary
      {
        id: "star-12",
        background: "var(--gradient-primary)",
        width: 35,
        height: 35,
        initialTop: 55,
        initialLeft: 75,
        opacity: 0.55,
        speed: 0.021,
        amplitude: 42,
        frequency: 0.8,
        direction: -1,
        phaseOffset: 1.9,
        parallaxFactor: 0.45,
        blur: "blur-xl",
      },
    ],
    [],
  ); // Static array - no dependencies
  const addToStars = (el: HTMLDivElement | null) => {
    if (el && !starsRef.current.includes(el)) {
      starsRef.current.push(el);
    }
  };

  // Parallax scroll effect với unique trajectories và gia tốc
  useEffect(() => {
    if (!containerRef.current || !isClient) return;

    let animationFrameId: number;
    let lastScrollY = 0;
    let velocity = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Tính gia tốc dựa trên sự thay đổi scroll
      const scrollDelta = scrollY - lastScrollY;
      velocity += scrollDelta * 0.01; // Gia tốc nhẹ
      velocity *= 0.95; // Damping để giảm dần
      lastScrollY = scrollY;

      starsRef.current.forEach((star, index) => {
        if (!star || !backgroundElements[index]) return;

        const element = backgroundElements[index];
        const {
          initialTop,
          initialLeft,
          speed,
          amplitude,
          frequency,
          direction,
          phaseOffset,
          parallaxFactor,
        } = element;

        // Tính toán vị trí theo scroll với parallax và gia tốc (ngược hướng: lên khi scroll xuống)
        const parallaxOffset = scrollY * parallaxFactor * speed * -1; // Âm để di chuyển ngược
        const accelerationOffset = velocity * parallaxFactor * 2; // Thêm gia tốc

        // Tạo quỹ đạo dao động unique nhưng nhẹ nhàng hơn
        const time = (scrollY + phaseOffset) * frequency * 0.005; // Giảm frequency
        const oscillationX = Math.sin(time) * amplitude * direction * 0.3; // Giảm biên độ
        const oscillationY = Math.cos(time * 1.2) * amplitude * 0.2; // Dao động Y nhẹ hơn

        // Vị trí cuối cùng với tốc độ chậm hơn
        const finalTop =
          (initialTop + parallaxOffset + accelerationOffset + oscillationY) %
          (windowHeight + 300);
        const finalLeft = (initialLeft + oscillationX) % 120;

        // Format numbers để tránh hydration mismatch
        const formattedLeft = Math.round(finalLeft * 100) / 100;
        const formattedTop = Math.round(finalTop * 100) / 100;

        // Áp dụng transform
        star.style.transform = `translate3d(${formattedLeft}vw, ${formattedTop}px, 0)`;

        // Tạo hiệu ứng fade in/out khi ở rìa màn hình
        const opacity =
          Math.round(
            element.opacity *
              Math.min(
                1,
                Math.max(
                  0.2,
                  1 -
                    Math.abs(formattedTop - windowHeight / 2) /
                      (windowHeight / 2),
                ),
              ) *
              1000,
          ) / 1000;

        star.style.opacity = opacity.toString();
      });
    };

    // Smooth animation với requestAnimationFrame
    const animateParallax = () => {
      handleScroll();
      animationFrameId = requestAnimationFrame(animateParallax);
    };

    // Khởi động animation
    animateParallax();

    // Cleanup
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [backgroundElements, isClient]);

  // Chỉ render khi client để tránh hydration mismatch
  if (!isClient) {
    return (
      <div
        ref={containerRef}
        className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
        style={{ willChange: "transform" }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
      style={{ willChange: "transform" }}
    >
      {backgroundElements.map((element) => (
        <div
          ref={addToStars}
          key={element.id}
          className={`absolute rounded-full transition-opacity duration-300 ${element.blur}`}
          style={{
            background: element.background,
            width: `${element.width}px`,
            height: `${element.height}px`,
            // Vị trí ban đầu - sẽ được override bởi transform
            top: `${element.initialTop}%`,
            left: `${element.initialLeft}%`,
            opacity: element.opacity,
            willChange: "transform, opacity",
            // Thêm box-shadow để tạo hiệu ứng glow
            boxShadow: `0 0 ${element.width * 0.8}px ${element.background}40`,
          }}
        />
      ))}
    </div>
  );
};

export default BubblesOnBackground;
