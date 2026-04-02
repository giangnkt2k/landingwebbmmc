import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

export default function PriceTable() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "-20%", amount: 0.1 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  // --- Data Bảng Giá ---
  const pricingData = [
    {
      feature: "Thiết kế Giao diện",
      desc: "Chuẩn mực, Mobile-first",
      basic: "Template cao cấp",
      stander: "Tùy biến theo Brand",
      premium: "Custom 100% Độc bản",
    },
    {
      feature: "Tính năng Thương mại",
      desc: "Luồng mua hàng & Bộ lọc",
      basic: "Luồng cơ bản",
      stander: "Giỏ hàng thông minh",
      premium: "Module chuyên sâu",
    },
    {
      feature: "Tối ưu Marketing",
      desc: "SEO & Tracking Ads",
      basic: "Tốc độ tải nhanh",
      stander: "Core Web Vitals + Pixel",
      premium: "Bảo mật cấp độ cao",
    },
    {
      feature: "Quản trị & Hỗ trợ",
      desc: "Dịch vụ sau bàn giao",
      basic: "Hướng dẫn vận hành",
      stander: "Support kỹ thuật 24/7",
      premium: "Quản trị trọn gói",
    },
  ];

  const plans = [
    { id: "basic", name: "BASIC", price: "~7M", highlighted: false },
    { id: "stander", name: "STANDER", price: "~12M", highlighted: true },
    { id: "premium", name: "PREMIUM", price: "~20M", highlighted: false },
  ];

  // --- Animation Variants ---
  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const tableVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.2, ease: "easeOut" },
    },
  };

  const mobileCardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (idx) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.2 + idx * 0.2,
        type: "spring",
        bounce: 0.3,
      },
    }),
  };

  return (
    <div className=" min-h-screen font-sans text-[var(--text-primary)] flex flex-col justify-center">
      {/* Inject CSS Variables */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        :root {
          --bg-primary: #0d0f14;
          --bg-secondary: #141824;
          --text-primary: #ffffff;
          --text-secondary: #aeb3c2;
          --accent: #00d4ff;
          --gradient-primary: linear-gradient(135deg, #1da1f2 0%, #7b3fe4 50%, #181618 100%);
          --radius-card: 16px;
          --max-width: 1200px;
          --mobile-pad: 20px;
        }
        body { margin: 0; background-color: var(--bg-primary); overflow-x: hidden; }
        
        .glass-table {
          background: rgba(20, 24, 36, 0.4);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glass-card {
          background: rgba(20, 24, 36, 0.5);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
      `,
        }}
      />

      {/* --- SECTION 4: BẢNG GIÁ DỊCH VỤ --- */}
      <section
        ref={containerRef}
        className="relative py-24 md:py-32 px-[var(--mobile-pad)] md:px-0"
      >
        {/* Khối sáng nền (Ambient Glow) bám theo bảng */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] md:w-[60%] h-[60%] bg-[#b655f7]/10 blur-[120px] rounded-[100%] pointer-events-none z-0"></div>
        <div className="absolute top-1/3 left-1/4 w-[40%] h-[40%] bg-[#1da1f2]/10 blur-[100px] rounded-[100%] pointer-events-none z-0"></div>

        <div className="max-w-[var(--max-width)] mx-auto relative z-10">
          {/* Title */}
          <motion.div
            variants={titleVariants}
            initial="hidden"
            animate={controls}
            className="flex justify-center mb-12 md:mb-20 text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-widest uppercase text-white">
              Bảng giá dịch vụ
            </h2>
          </motion.div>

          {/* --- CẤU TRÚC DESKTOP & TABLET (DẠNG BẢNG/GRID) --- */}
          <motion.div
            variants={tableVariants}
            initial="hidden"
            animate={controls}
            className="hidden md:block glass-table rounded-3xl overflow-hidden"
          >
            {/* Header Row */}
            <div className="grid grid-cols-4 border-b border-white/10">
              <div className="p-8 flex items-center">
                <h3 className="text-sm font-bold tracking-widest text-white/70 uppercase">
                  Tính năng hệ thống
                </h3>
              </div>
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`p-8 text-center flex items-center justify-center ${
                    plan.highlighted
                      ? "bg-[#b655f7]/10 border-t-[3px] border-[#b655f7]"
                      : "border-t-[3px] border-transparent"
                  }`}
                >
                  <h3 className="text-lg font-bold tracking-wide">
                    {plan.name}{" "}
                    <span className="text-white/50 font-normal">
                      | {plan.price}
                    </span>
                  </h3>
                </div>
              ))}
            </div>

            {/* Body Rows */}
            {pricingData.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                {/* Cột 1: Thông tin tính năng */}
                <div className="p-8">
                  <h4 className="text-base font-bold text-white mb-1">
                    {row.feature}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {row.desc}
                  </p>
                </div>

                {/* Cột 2: BASIC */}
                <div className="p-8 text-center flex items-center justify-center text-sm text-[var(--text-secondary)]">
                  {row.basic}
                </div>

                {/* Cột 3: STANDER (Highlight) */}
                <div className="p-8 text-center flex items-center justify-center text-sm text-[var(--text-primary)] bg-[#b655f7]/10">
                  {row.stander}
                </div>

                {/* Cột 4: PREMIUM */}
                <div className="p-8 text-center flex items-center justify-center text-sm text-[var(--text-secondary)]">
                  {row.premium}
                </div>
              </div>
            ))}
          </motion.div>

          {/* --- CẤU TRÚC MOBILE (DẠNG THẺ/CARDS) --- */}
          <div className="md:hidden flex flex-col gap-6">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                custom={idx}
                variants={mobileCardVariants}
                initial="hidden"
                animate={controls}
                className={`glass-card rounded-2xl overflow-hidden relative ${
                  plan.highlighted
                    ? "border-[#b655f7]/50 ring-1 ring-[#b655f7]/50"
                    : ""
                }`}
              >
                {/* Nền Highlight cho thẻ Stander */}
                {plan.highlighted && (
                  <div className="absolute inset-0 bg-gradient-to-b from-[#b655f7]/20 to-transparent pointer-events-none"></div>
                )}

                {/* Card Header */}
                <div
                  className={`p-6 border-b ${plan.highlighted ? "border-[#b655f7]/30" : "border-white/10"}`}
                >
                  <h3 className="text-xl font-bold tracking-wide text-center">
                    {plan.name}{" "}
                    <span className="text-white/50 font-normal">
                      | {plan.price}
                    </span>
                  </h3>
                </div>

                {/* Card Body (Danh sách tính năng) */}
                <div className="p-6 flex flex-col gap-5 relative z-10">
                  {pricingData.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex flex-col gap-1">
                      <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wider">
                        {row.feature}
                      </span>
                      <span
                        className={`text-sm font-medium ${plan.highlighted ? "text-white" : "text-[var(--text-secondary)]"}`}
                      >
                        {row[plan.id]}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
