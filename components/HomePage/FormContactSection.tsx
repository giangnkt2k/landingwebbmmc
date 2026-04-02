import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, Globe } from "lucide-react";

export default function App() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "-10%", once: false });

  // --- State quản lý Form ---
  const [contactInfo, setContactInfo] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // --- Function xử lý Gửi thông tin ---
  const handleSubscribe = async () => {
    // 1. Validate cơ bản
    if (!contactInfo.trim()) {
      setStatus({
        type: "error",
        message: "Vui lòng nhập thông tin liên hệ của bạn!",
      });
      return;
    }

    // 2. Set trạng thái đang tải
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      // 3. MÔ PHỎNG GỌI API ĐẾN BACKEND
      // Ở dự án thực tế sử dụng Next.js, bạn sẽ gọi fetch đến thư mục /api/ của bạn.
      // VD: await fetch('/api/send-mail', { method: 'POST', body: JSON.stringify({ contact: contactInfo }) });

      await new Promise((resolve) => setTimeout(resolve, 1500)); // Cố tình delay 1.5s để thấy hiệu ứng loading

      // 4. Xử lý thành công
      setStatus({
        type: "success",
        message: "Gửi thông tin thành công! Chuyên gia sẽ sớm liên hệ với bạn.",
      });
      setContactInfo(""); // Reset input
    } catch (error) {
      // 5. Xử lý lỗi
      setStatus({
        type: "error",
        message: "Có lỗi xảy ra khi gửi. Vui lòng thử lại sau!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className=" min-h-screen font-sans text-[var(--text-primary)] flex flex-col justify-center relative">
      {/* Inject CSS Variables */}
      <style
        dangerouslySetInnerHTML={{
          __html: `

        .cta-glass-card {
          background: linear-gradient(145deg, rgba(20, 30, 60, 0.6) 0%, rgba(15, 20, 35, 0.8) 100%);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255,255,255,0.05);
        }

        .info-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
        }
      `,
        }}
      />

      {/* Khối sáng nền (Ambient Glows) - Đặt ở level cao để không bị cắt */}
      <div className="fixed inset-0 pointer-events-none -z-5">
        <div className="absolute top-[70vh] left-1/4 w-[500px] h-[500px] bg-[#1da1f2]/15 blur-[150px] rounded-[100%] mix-blend-screen"></div>
        <div className="absolute top-[80vh] right-1/4 w-[400px] h-[400px] bg-[#b655f7]/15 blur-[120px] rounded-[100%] mix-blend-screen"></div>
      </div>

      {/* --- SECTION 5: CALL TO ACTION (CTA) --- */}
      <section
        ref={containerRef}
        className="relative py-24 px-[var(--mobile-pad)] md:px-0 z-10"
      >
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="cta-glass-card rounded-[var(--radius-card)] p-8 md:p-16 relative overflow-hidden"
          >
            {/* Vệt sáng chéo trên thẻ (Glow effect on card edge) */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            <div className="flex flex-col items-center text-center">
              {/* Tiêu đề */}
              <motion.h2
                variants={itemVariants}
                className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight"
              >
                Sẵn sàng sở hữu một <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b655f7] via-[#8a63f7] to-[#1da1f2] uppercase">
                  Website sinh lời?
                </span>
              </motion.h2>

              {/* Phụ đề */}
              <motion.p
                variants={itemVariants}
                className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed mb-10"
              >
                Đừng để đối thủ bỏ xa bạn trên nền tảng số.{" "}
                <br className="hidden md:block" />
                <span className="text-white font-medium">BM Agency</span> cam
                kết bảo hành kỹ thuật miễn phí{" "}
                <span className="text-white font-semibold">02 NĂM</span> và hỗ
                trợ nhập liệu{" "}
                <span className="text-white font-semibold">50 sản phẩm</span>{" "}
                đầu tiên.
              </motion.p>

              {/* --- FORM THU THẬP LEAD --- */}
              <motion.div
                variants={itemVariants}
                className="w-full max-w-xl mx-auto mb-12"
              >
                <div className="relative flex items-center group">
                  {/* Khung Input */}
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => {
                      setContactInfo(e.target.value);
                      if (status.type) setStatus({ type: "", message: "" }); // Xóa lỗi khi người dùng gõ lại
                    }}
                    disabled={isLoading}
                    placeholder="Nhập số điện thoại hoặc email của bạn..."
                    className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-400 text-sm md:text-base rounded-full py-4 pl-6 pr-32 md:pr-44 focus:outline-none focus:border-[#b655f7]/50 focus:bg-white/10 transition-all duration-300 disabled:opacity-50"
                  />

                  {/* Nút Gửi */}
                  <button
                    onClick={handleSubscribe}
                    disabled={isLoading}
                    className="absolute right-1.5 top-1.5 bottom-1.5 bg-gradient-to-r from-[#1da1f2] to-[#b655f7] text-white font-semibold text-sm md:text-base px-6 md:px-8 rounded-full hover:shadow-[0_0_20px_rgba(182,85,247,0.5)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none min-w-[100px]"
                  >
                    {isLoading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        Gửi
                        <svg
                          className="w-4 h-4 hidden md:block"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                </div>

                {/* Text chú thích & Hiển thị thông báo trạng thái */}
                <div className="mt-3 min-h-[24px]">
                  {status.message ? (
                    <p
                      className={`text-sm flex items-center justify-center gap-1.5 ${status.type === "error" ? "text-red-400" : "text-green-400"}`}
                    >
                      {status.message}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#1da1f2]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      Hãy để lại sđt hoặc email để được nhận tư vấn từ chuyên
                      gia
                    </p>
                  )}
                </div>
              </motion.div>

              {/* --- THÔNG TIN LIÊN HỆ --- */}
              <motion.div
                variants={itemVariants}
                className="w-full md:w-auto info-pill rounded-3xl p-4 md:px-8 md:py-5 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
              >
                {/* Điện thoại */}
                <a
                  href="tel:0332160900"
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                >
                  <Phone
                    className="text-[#1da1f2] group-hover:scale-110 transition-transform"
                    size={20}
                  />
                  <span className="font-medium tracking-wide">
                    0332.160.900
                  </span>
                </a>

                <div className="hidden md:block w-px h-6 bg-white/10"></div>

                {/* Email */}
                <a
                  href="mailto:info@bmmc.vn"
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                >
                  <Mail
                    className="text-[#1da1f2] group-hover:scale-110 transition-transform"
                    size={20}
                  />
                  <span className="font-medium tracking-wide">
                    info@bmmc.vn
                  </span>
                </a>

                <div className="hidden md:block w-px h-6 bg-white/10"></div>

                {/* Website */}
                <a
                  href="https://www.bmmc.vn"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
                >
                  <Globe
                    className="text-[#1da1f2] group-hover:scale-110 transition-transform"
                    size={20}
                  />
                  <span className="font-medium tracking-wide">www.bmmc.vn</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
