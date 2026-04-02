import React from "react";
import { motion } from "framer-motion";

const StoreOffIcon = ({ className, size = 32 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M3 3l18 18"></path>
    <path d="M5 5.5V7c0 1.1.9 2 2 2h10m3-2v-1.5a2 2 0 0 0-2-2H6"></path>
    <path d="M5 13v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"></path>
    <path d="M10 13v4"></path>
    <path d="M14 13v4"></path>
  </svg>
);

const GhostIcon = ({ className, size = 32 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 10h.01"></path>
    <path d="M15 10h.01"></path>
    <path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"></path>
  </svg>
);

const MoneyIcon = ({ className, size = 32 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="6" width="20" height="12" rx="2"></rect>
    <circle cx="12" cy="12" r="2"></circle>
    <path d="M6 12h.01M18 12h.01"></path>
  </svg>
);

export default function SituationSection() {
  const problems = [
    {
      title: "Chưa có website?",
      desc: "Bạn đang hào phóng nhường lại 80% thị phần khách hàng online béo bở cho các đối thủ cạnh tranh trực tiếp ngay trong ngành.",
      icon: <StoreOffIcon className="text-[#a855f7]" size={32} />,
    },
    {
      title: "Có cũng như không?",
      desc: "Khách hàng rời đi chỉ sau 3 giây truy cập vì giao diện rập khuôn, tốc độ tải chậm, thiếu chuyên nghiệp và không phản ánh đúng uy tín.",
      icon: <GhostIcon className="text-[#a855f7]" size={32} />,
    },
    {
      title: "Đốt tiền Ads vô ích?",
      desc: "Trải nghiệm người dùng (UX) kém, thiết kế thiếu khoa học và các điểm chạm (CTA) rời rạc đang khiến mọi chiến dịch lãng phí ngân sách.",
      icon: <MoneyIcon className="text-[#a855f7]" size={32} />,
    },
  ];
  return (
    <section className="relative py-24 md:py-32 px-[var(--mobile-pad)] md:px-0">
      <div className="max-w-[var(--max-width)] mx-auto relative z-10">
        {/* Header Text Bay Từ Dưới Lên */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-15%" }}
          className="text-center mb-16 md:mb-20 max-w-4xl mx-auto flex flex-col items-center"
        >
          <h2 className="text-3xl md:text-5xl leading-tight md:leading-[1.25] font-bold text-white tracking-tight mb-8">
            Đâu là{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6b61ff] to-[#b655f7]">
              rào cản
            </span>{" "}
            khiến doanh nghiệp
            <br className="hidden md:block" /> chưa bứt phá trên nền tảng số?
          </h2>

          {/* Thanh kẻ ngang (Separator) */}
          <div className="w-16 h-1 bg-gradient-to-r from-[#6b61ff] to-[#b655f7] rounded-full mb-8"></div>

          <div className="text-[var(--text-secondary)] text-sm md:text-base tracking-wider leading-relaxed">
            <p className="uppercase mb-1">
              KHÁCH HÀNG SẼ KHÔNG CHỜ ĐỢI, VÀ ĐỐI THỦ CỦA BẠN CŨNG VẬY.
            </p>
            <p>Đã đến lúc Doanh nghiệp cần một cuộc ĐẠI TU TOÀN DIỆN!</p>
          </div>
        </motion.div>

        {/* Cấu trúc Grid 3 cột cho Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((item, idx) => (
            <motion.div
              key={idx}
              // Animation bay từ dưới lên tuần tự (stagger qua delay)
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: "easeOut" }}
              viewport={{ once: true, margin: "-15%" }}
              className="glass-card p-8 md:p-10 rounded-[var(--radius-card)] flex flex-col items-start gap-6 transition-all duration-300"
            >
              {/* Icon với hiệu ứng màu Gradient */}
              <div className="p-3 rounded-2xl bg-[#a855f7]/10 border border-[#a855f7]/20 flex items-center justify-center">
                {item.icon}
              </div>

              <div className="flex flex-col gap-4 mt-2">
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide">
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
    </section>
  );
}
