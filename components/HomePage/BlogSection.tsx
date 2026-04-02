"use client";
import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowLeft, ArrowRight, Clock, Eye } from "lucide-react";
import { useWordPress } from "@/hooks/useWordPress";
import { BlogPost } from "@/lib/wordpress-api";

// Debug utilities (only in development)
if (process.env.NODE_ENV === "development") {
  import("@/lib/wordpress-debug");
}

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// BlogCard Component
const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => {
  const [imageError, setImageError] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  const truncateTitle = (title: string, maxLength: number = 50) => {
    return title.length > maxLength
      ? title.substring(0, maxLength) + "..."
      : title;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Enhanced fallback images for different topics
  const getFallbackImage = () => {
    const category = post.category?.toLowerCase() || "general";
    const fallbackImages = {
      design:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop&auto=format",
      seo: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop&auto=format",
      marketing:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
      mobile:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop&auto=format",
      cloud:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&auto=format",
      digital:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop&auto=format",
      ecommerce:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&auto=format",
      general:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop&auto=format",
    };

    return fallbackImages[category] || fallbackImages["general"];
  };

  const handleImageError = () => {
    setImageError(true);
    setIsImageLoading(false);
  };

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  // Get the best image source
  const getImageSource = () => {
    if (imageError) return getFallbackImage();
    return post.featured_image_url || getFallbackImage();
  };

  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="blog-card group cursor-pointer">
        <div className="relative overflow-hidden rounded-[16px] bg-[#141824] border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            {/* Loading placeholder */}
            {isImageLoading && (
              <div className="absolute inset-0 bg-[#1a1d29] animate-pulse flex items-center justify-center">
                <div className="w-12 h-12 border-2 border-[#00D4FF]/30 border-t-[#00D4FF] rounded-full animate-spin"></div>
              </div>
            )}

            <img
              src={getImageSource()}
              alt={post.title.rendered}
              className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-500 ${
                isImageLoading ? "opacity-0" : "opacity-100"
              }`}
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="lazy"
            />

            {/* Debug info for development */}
            {process.env.NODE_ENV === "development" && imageError && (
              <div className="absolute top-2 right-2 bg-red-500/80 text-white text-xs px-2 py-1 rounded">
                Fallback Image
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Category badge */}
            {post.category && post.category !== "General" && (
              <div className="absolute top-3 left-3 bg-[#00D4FF]/90 text-white text-xs font-medium px-2 py-1 rounded-full">
                {post.category}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            {/* Date */}
            <div className="flex items-center text-[#AEB3C2] text-sm">
              <Clock className="mr-2 text-[#00D4FF]" size={16} />
              {formatDate(post.date)}
            </div>

            {/* Title */}
            <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-[#00D4FF] transition-colors duration-300">
              {truncateTitle(post.title.rendered)}
            </h3>

            {/* Excerpt */}
            <div
              className="text-[#AEB3C2] text-sm line-clamp-3"
              dangerouslySetInnerHTML={{
                __html:
                  post.excerpt.rendered
                    .replace(/<[^>]*>/g, "")
                    .substring(0, 100) + "...",
              }}
            />

            {/* Read More Button */}
            <div className="flex items-center text-[#00D4FF] text-sm group-hover:translate-x-2 transition-transform duration-300">
              <span className="mr-2">Đọc thêm</span>
              <Eye size={16} />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

const BlogSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Use custom WordPress hook
  const {
    posts: blogPosts,
    isLoading,
    error,
    retryCount,
    refetch,
  } = useWordPress({
    limit: 8,
    useApiRoute: false, // Set to true to use Next.js API route
  });

  // Debug logging for loaded posts
  useEffect(() => {
    if (blogPosts.length > 0 && process.env.NODE_ENV === "development") {
      console.log("🎉 Blog posts loaded in BlogSection:", blogPosts.length);
      blogPosts.forEach((post, index) => {
        console.log(`📝 Post ${index + 1}:`, {
          title: post.title.rendered,
          featured_image_url: post.featured_image_url,
          featured_media_id: post.featured_media,
          category: post.category,
          has_embedded_media: !!post._embedded?.["wp:featuredmedia"],
        });
      });
    }
  }, [blogPosts]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Animation for title
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      },
    );

    // Animation for cards
    gsap.fromTo(
      ".blog-card",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00D4FF]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7B3FE4]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            <span className="uppercase bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] bg-clip-text text-transparent">
              Blog & Insights
            </span>
          </h2>
          <p className="text-[#AEB3C2] text-lg max-w-2xl mx-auto">
            Khám phá những kiến thức mới nhất về công nghệ, thiết kế và
            marketing từ đội ngũ chuyên gia của chúng tôi
          </p>
        </div>

        {/* Blog Slider */}
        {isLoading ? (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00D4FF] mb-4"></div>
            {retryCount > 0 && (
              <p className="text-[#AEB3C2] text-sm">
                Đang thử lại... (lần {retryCount}/3)
              </p>
            )}
          </div>
        ) : error ? (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="bg-red-500/10 border border-red-500/20 rounded-[16px] p-8 max-w-lg mx-auto text-center">
              <h3 className="text-red-400 font-semibold text-lg mb-4">
                Không thể tải bài viết
              </h3>
              <p className="text-[#AEB3C2] text-sm mb-6">{error}</p>
              <button
                onClick={refetch}
                className="bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] text-white font-semibold rounded-[10px] h-[44px] px-6 hover:shadow-lg transition-all duration-300"
              >
                Thử lại
              </button>
            </div>
          </div>
        ) : blogPosts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-20">
            <div className="bg-[#141824]/50 border border-white/10 rounded-[16px] p-8 max-w-lg mx-auto text-center">
              <h3 className="text-[#AEB3C2] font-semibold text-lg mb-4">
                Chưa có bài viết nào
              </h3>
              <p className="text-[#AEB3C2] text-sm">
                Hãy quay lại sau để xem những bài viết mới nhất.
              </p>
            </div>
          </div>
        ) : (
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              navigation={{
                prevEl: ".blog-prev",
                nextEl: ".blog-next",
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 3,
                },
                1280: {
                  slidesPerView: 4,
                },
              }}
              className="pb-12"
            >
              {blogPosts.map((post) => (
                <SwiperSlide key={post.id}>
                  <BlogCard post={post} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button className="blog-prev w-12 h-12 bg-white/10 hover:bg-[#00D4FF]/20 border border-white/20 hover:border-[#00D4FF]/50 rounded-full flex items-center justify-center text-white hover:text-[#00D4FF] transition-all duration-300">
                <ArrowLeft />
              </button>
              <button className="blog-next w-12 h-12 bg-white/10 hover:bg-[#00D4FF]/20 border border-white/20 hover:border-[#00D4FF]/50 rounded-full flex items-center justify-center text-white hover:text-[#00D4FF] transition-all duration-300">
                <ArrowRight />
              </button>
            </div>
          </div>
        )}

        {/* View More Button */}
        <div className="text-center mt-12">
          <a
            href="https://bmmc.vn/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-gradient-to-r from-[#1DA1F2] via-[#7B3FE4] to-[#C83CB9] text-white font-semibold rounded-[10px] h-[52px] px-8 hover:shadow-2xl hover:shadow-[#00D4FF]/25 transition-all duration-300 transform hover:-translate-y-1"
          >
            Xem thêm bài viết
          </a>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.3);
          width: 8px;
          height: 8px;
        }
        .swiper-pagination-bullet-active {
          background: #00d4ff;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default BlogSection;
