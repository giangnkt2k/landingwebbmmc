/**
 * Custom React Hook for WordPress integration
 * Simplifies WordPress API usage across components
 */
import { useState, useEffect, useCallback } from "react";
import { BlogPost, wpApi } from "@/lib/wordpress-api";

interface UseWordPressOptions {
  limit?: number;
  useApiRoute?: boolean; // Use Next.js API route instead of direct fetch
  cacheTime?: number;
}

interface UseWordPressReturn {
  posts: BlogPost[];
  isLoading: boolean;
  error: string | null;
  retryCount: number;
  refetch: () => void;
  clearCache: () => void;
}

export const useWordPress = (
  options: UseWordPressOptions = {},
): UseWordPressReturn => {
  const { limit = 8, useApiRoute = false, cacheTime = 5 * 60 * 1000 } = options;

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const fetchPosts = useCallback(
    async (attempt: number = 1) => {
      try {
        setIsLoading(true);
        setError(null);

        let fetchedPosts: BlogPost[];

        if (useApiRoute) {
          // Use Next.js API route (avoids CORS)
          const response = await fetch(`/api/wordpress/posts?limit=${limit}`);
          const result = await response.json();

          if (!result.success) {
            throw new Error(result.error || "Failed to fetch posts");
          }

          fetchedPosts = result.data;
          console.log(
            `Fetched ${fetchedPosts.length} posts from API route (${result.source})`,
          );
        } else {
          // Direct WordPress API call
          fetchedPosts = await wpApi.getBlogPosts(limit);
          console.log(
            `Fetched ${fetchedPosts.length} posts directly from WordPress`,
          );
        }

        setPosts(fetchedPosts);
        setRetryCount(0);
      } catch (err) {
        console.error(`WordPress fetch error (attempt ${attempt}):`, err);

        const maxRetries = 3;
        if (attempt < maxRetries) {
          setRetryCount(attempt);
          const delay = Math.pow(2, attempt) * 1000;

          setTimeout(() => {
            fetchPosts(attempt + 1);
          }, delay);
          return;
        }

        setError(err instanceof Error ? err.message : "Unknown error occurred");

        // Load fallback data
        const fallbackPosts: BlogPost[] = [
          {
            id: 1,
            title: { rendered: "Xu hướng thiết kế web 2024" },
            excerpt: {
              rendered:
                "Khám phá những xu hướng thiết kế web mới nhất cho năm 2024...",
            },
            content: { rendered: "" },
            date: "2024-03-20T10:00:00",
            modified: "2024-03-20T10:00:00",
            featured_media: 1,
            link: "https://bmmc.vn/xu-huong-thiet-ke-web-2024/",
            slug: "xu-huong-thiet-ke-web-2024",
            featured_image_url:
              "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop&auto=format",
            category: "Web Design",
          },
          {
            id: 2,
            title: { rendered: "Tối ưu SEO cho website" },
            excerpt: {
              rendered:
                "Hướng dẫn chi tiết cách tối ưu SEO hiệu quả để website ranking cao hơn...",
            },
            content: { rendered: "" },
            date: "2024-03-18T10:00:00",
            modified: "2024-03-18T10:00:00",
            featured_media: 2,
            link: "https://bmmc.vn/toi-uu-seo-cho-website/",
            slug: "toi-uu-seo-cho-website",
            featured_image_url:
              "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop&auto=format",
            category: "SEO",
          },
          {
            id: 3,
            title: { rendered: "Marketing số thời đại 4.0" },
            excerpt: {
              rendered:
                "Chiến lược marketing hiện đại cho doanh nghiệp trong kỷ nguyên số...",
            },
            content: { rendered: "" },
            date: "2024-03-15T10:00:00",
            modified: "2024-03-15T10:00:00",
            featured_media: 3,
            link: "https://bmmc.vn/marketing-so-thoi-dai-4-0/",
            slug: "marketing-so-thoi-dai-4-0",
            featured_image_url:
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&auto=format",
            category: "Digital Marketing",
          },
          {
            id: 4,
            title: { rendered: "UX/UI Design căn bản" },
            excerpt: {
              rendered:
                "Những nguyên tắc cơ bản trong thiết kế giao diện người dùng...",
            },
            content: { rendered: "" },
            date: "2024-03-12T10:00:00",
            modified: "2024-03-12T10:00:00",
            featured_media: 4,
            link: "https://bmmc.vn/ux-ui-design-co-ban/",
            slug: "ux-ui-design-co-ban",
            featured_image_url:
              "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop&auto=format",
            category: "UI/UX",
          },
        ];

        setPosts(fallbackPosts);
      } finally {
        setIsLoading(false);
      }
    },
    [limit, useApiRoute],
  );

  const refetch = useCallback(() => {
    setError(null);
    setRetryCount(0);
    fetchPosts(1);
  }, [fetchPosts]);

  const clearCache = useCallback(async () => {
    if (useApiRoute) {
      try {
        await fetch("/api/wordpress/posts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "clearCache" }),
        });
      } catch (err) {
        console.warn("Failed to clear server cache:", err);
      }
    }

    // Clear client-side cache
    if (typeof window !== "undefined") {
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("bmmc_wp_")) {
          localStorage.removeItem(key);
        }
      });
    }

    refetch();
  }, [useApiRoute, refetch]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return {
    posts,
    isLoading,
    error,
    retryCount,
    refetch,
    clearCache,
  };
};

// Hook for single post
export const useWordPressPost = (slug: string) => {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedPost = await wpApi.getPostBySlug(slug);
        setPost(fetchedPost);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch post");
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

  return { post, isLoading, error };
};
