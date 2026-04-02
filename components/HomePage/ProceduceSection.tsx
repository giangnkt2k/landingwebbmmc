import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

export default function App() {
  const containerRef = useRef(null);

  // Sử dụng useInView để theo dõi khi nào section đi vào màn hình (hỗ trợ trigger lặp lại)
  const isInView = useInView(containerRef, { margin: "-20%", amount: 0.1 });

  // Điều khiển animation một cách có chủ đích (giống timeline của GSAP)
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      // Tự động thu hồi animation (reverse) khi cuộn ngược lên khỏi màn hình
      controls.start("hidden");
    }
  }, [isInView, controls]);

  const phases = [
    {
      phase: "01",
      title: "Tư vấn giải pháp",
      desc: "Phân tích mô hình, đề xuất cấu trúc sát mục tiêu.",
      titleColor: "text-[#1da1f2]",
      dotColor: "border-[#b655f7]",
    },
    {
      phase: "02",
      title: "Thiết kế UI/UX",
      desc: "Trình bày Demo giao diện và chốt phương án.",
      titleColor: "text-[#b655f7]",
      dotColor: "border-[#1da1f2]",
    },
    {
      phase: "03",
      title: "Lập trình Web",
      desc: "Viết mã nguồn, tối ưu SEO kỹ thuật và tốc độ tải.",
      titleColor: "text-[#b655f7]",
      dotColor: "border-[#b655f7]",
    },
    {
      phase: "04",
      title: "Kiểm thử (UAT)",
      desc: "Khách hàng test luồng và rà soát lỗi hiển thị.",
      titleColor: "text-[#1da1f2]",
      dotColor: "border-[#1da1f2]",
    },
    {
      phase: "05",
      title: "Bàn giao",
      desc: "Up source lên tên miền, kích hoạt bảo hành 2 năm.",
      titleColor: "text-[#1da1f2]",
      dotColor: "border-[#b655f7]",
    },
  ];

  // --- Khai báo Variants (Trạng thái cho Animation) ---
  const desktopLineVariants = {
    hidden: { width: "0%" },
    visible: {
      width: "calc(100% - 80px)",
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const mobileLineVariants = {
    hidden: { height: "0%" },
    visible: {
      height: "100%",
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const desktopCardVariants = {
    hidden: (idx) => ({ opacity: 0, y: idx % 2 === 0 ? 50 : -50 }),
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3 + idx * 0.25,
        type: "spring",
        bounce: 0.3,
      },
    }),
  };

  const mobileCardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (idx) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: 0.3 + idx * 0.2,
        type: "spring",
        bounce: 0.3,
      },
    }),
  };

  return (
    <div className="min-h-screen font-sans text-[var(--text-primary)] flex flex-col justify-center">
      {/* --- SECTION 3: QUY TRÌNH LÀM VIỆC --- */}
      <section
        ref={containerRef}
        className="relative py-24 md:py-32 px-[var(--mobile-pad)] md:px-0"
      >
        <div className="max-w-[var(--max-width)] mx-auto relative z-10">
          {/* Title của Section 3 */}
          <motion.div
            variants={titleVariants}
            initial="hidden"
            animate={controls}
            className="flex justify-center mb-16 md:mb-32 relative text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#1da1f2] via-[#b655f7] to-[#1da1f2]">
              Quy trình làm việc
            </h2>
          </motion.div>

          {/* --- Cấu trúc Desktop (Ẩn trên Mobile & Tablet) --- */}
          <div className="hidden lg:block relative h-[550px] w-full mt-10">
            {/* Đường nền màu xám mờ */}
            <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[2px] bg-white/10 z-0"></div>

            {/* Đường Gradient được điều khiển (Timeline) */}
            <motion.div
              variants={desktopLineVariants}
              initial="hidden"
              animate={controls}
              className="absolute left-10 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#1da1f2] via-[#b655f7] to-[#1da1f2] z-0"
            />

            {/* Các điểm neo Timeline */}
            <div className="absolute left-10 right-10 top-0 bottom-0 flex justify-between items-center z-10">
              {phases.map((item, idx) => (
                <div
                  key={idx}
                  className="relative flex justify-center items-center"
                >
                  {/* Chấm tròn */}
                  <div
                    className={`w-6 h-6 rounded-full border-[3px] bg-[var(--bg-primary)] ${item.dotColor} z-10`}
                  ></div>

                  {/* Khung nội dung (Card) */}
                  <motion.div
                    custom={idx}
                    variants={desktopCardVariants}
                    initial="hidden"
                    animate={controls}
                    className={`absolute w-60 xl:w-72 glass-card p-6 rounded-xl ${
                      idx % 2 === 0
                        ? "top-8 xl:top-12"
                        : "bottom-8 xl:bottom-12"
                    }`}
                  >
                    <p className="text-sm text-white/50 font-bold tracking-widest mb-2">
                      PHASE // {item.phase}
                    </p>
                    <h4
                      className={`text-lg xl:text-xl font-bold mb-3 ${item.titleColor}`}
                    >
                      {item.title}
                    </h4>
                    <p className="text-sm xl:text-base text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* --- Cấu trúc Mobile & Tablet (Ẩn trên Desktop) --- */}
          <div className="flex flex-col gap-8 lg:hidden relative pl-12 mt-10">
            {/* Đường nền màu xám mờ dọc */}
            <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-white/10 z-0"></div>

            {/* Đường Gradient dọc được điều khiển */}
            <motion.div
              variants={mobileLineVariants}
              initial="hidden"
              animate={controls}
              className="absolute left-4 top-0 w-[2px] bg-gradient-to-b from-[#1da1f2] via-[#b655f7] to-[#1da1f2] z-0"
            />

            {phases.map((item, idx) => (
              <div key={idx} className="relative">
                {/* Chấm tròn */}
                <div
                  className={`absolute -left-[43px] top-6 w-6 h-6 rounded-full border-[4px] bg-[var(--bg-primary)] ${item.dotColor} z-10`}
                ></div>

                {/* Khung nội dung */}
                <motion.div
                  custom={idx}
                  variants={mobileCardVariants}
                  initial="hidden"
                  animate={controls}
                  className="glass-card p-6 md:p-8 rounded-xl"
                >
                  <p className="text-sm text-white/50 font-bold tracking-widest mb-2">
                    PHASE // {item.phase}
                  </p>
                  <h4
                    className={`text-xl md:text-2xl font-bold mb-3 ${item.titleColor}`}
                  >
                    {item.title}
                  </h4>
                  <p className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
