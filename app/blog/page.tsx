"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function BlogPage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F14] pt-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center py-20">
          <h1 className="text-5xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] bg-clip-text text-transparent">
              Blog & Insights
            </span>
          </h1>
          <p className="text-[#AEB3C2] text-lg max-w-2xl mx-auto mb-12">
            Khám phá kho tàng kiến thức về công nghệ, thiết kế và marketing
          </p>

          <div className="bg-gradient-to-r from-[#1DA1F2]/20 via-[#7B3FE4]/20 to-[#C83CB9]/20 rounded-[16px] p-8 backdrop-blur-sm border border-white/10">
            <h2 className="text-2xl font-semibold text-white mb-4">
              Trang blog đang được phát triển
            </h2>
            <p className="text-[#AEB3C2]">
              Trang blog sẽ sớm được hoàn thiện với nhiều bài viết hữu ích về
              công nghệ và marketing digital.
            </p>
            <div className="mt-8">
              <a
                href="/page"
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] text-white font-semibold rounded-[10px] h-[52px] px-8 hover:shadow-2xl hover:shadow-[#00D4FF]/25 transition-all duration-300 transform hover:-translate-y-1"
              >
                Quay lại trang chủ
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
