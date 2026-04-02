/**
 * WordPress REST API Utility
 * Optimized for bmmc.vn WordPress integration
 */

export interface WordPressImage {
  id: number;
  source_url: string;
  alt_text: string;
  media_details: {
    width: number;
    height: number;
    sizes: {
      medium?: { source_url: string; width: number; height: number };
      large?: { source_url: string; width: number; height: number };
      thumbnail?: { source_url: string; width: number; height: number };
    };
  };
}

export interface WordPressPost {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  date: string;
  modified: string;
  featured_media: number;
  link: string;
  slug: string;
  yoast_head_json?: {
    og_image?: { url: string }[];
  };
  _embedded?: {
    "wp:featuredmedia"?: WordPressImage[];
    "wp:term"?: Array<{ id: number; name: string; slug: string }[]>;
  };
}

export interface BlogPost extends WordPressPost {
  featured_image_url?: string;
  category?: string;
}

export class WordPressAPI {
  private baseUrl: string;
  private timeout: number = 10000;
  private maxRetries: number = 3;
  private apiKey?: string;
  private username?: string;
  private password?: string;

  constructor(
    baseUrl: string = process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
      "https://bmmc.vn/wp-json",
    options: {
      apiKey?: string;
      username?: string;
      password?: string;
    } = {},
  ) {
    this.baseUrl = baseUrl.replace(/\/$/, ""); // Remove trailing slash

    // Set authentication credentials
    this.apiKey = options.apiKey || process.env.WORDPRESS_API_KEY;
    this.username = options.username || process.env.WORDPRESS_API_USERNAME;
    this.password = options.password || process.env.WORDPRESS_API_PASSWORD;
  }

  /**
   * Get authentication headers
   */
  private getAuthHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: "application/json",
      "User-Agent": "BM-Agency-Website",
    };

    // Priority 1: API Key (Authorization Bearer)
    if (this.apiKey) {
      headers["Authorization"] = `Bearer ${this.apiKey}`;
    }
    // Priority 2: Basic Auth (Application Password)
    else if (this.username && this.password) {
      const credentials = btoa(`${this.username}:${this.password}`);
      headers["Authorization"] = `Basic ${credentials}`;
    }

    return headers;
  }

  /**
   * Get embedded image URL (fallback method)
   */
  private getEmbeddedImageUrl(post: WordPressPost): string | null {
    const sources = [
      post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.medium
        ?.source_url,
      post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.large
        ?.source_url,
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    ];

    for (const source of sources) {
      if (source && this.isValidImageUrl(source)) {
        return source;
      }
    }

    return null;
  }

  /**
   * Get optimized image URL with proper priority: featured_media first
   */
  async getOptimizedImageUrlAsync(post: WordPressPost): Promise<string> {
    console.log(`🔍 Getting optimized image for post ${post.id}...`);

    // Priority 1: Featured Media API call (most accurate)
    if (post.featured_media && post.featured_media > 0) {
      console.log(
        `🎯 Found featured_media ID: ${post.featured_media}, fetching from API...`,
      );
      try {
        const mediaUrl = await this.getFeaturedMedia(post.featured_media);
        if (mediaUrl && this.isValidImageUrl(mediaUrl)) {
          console.log(`✅ Featured media API success: ${mediaUrl}`);
          return mediaUrl;
        }
        console.log(`⚠️ Featured media API returned invalid URL: ${mediaUrl}`);
      } catch (error) {
        console.log(
          `❌ Featured media API failed for ID ${post.featured_media}:`,
          error,
        );
      }
    }

    // Priority 2: Fallback to embedded data if API fails
    const embeddedImageUrl = this.getEmbeddedImageUrl(post);
    if (embeddedImageUrl) {
      console.log(`✅ Using embedded image: ${embeddedImageUrl}`);
      return embeddedImageUrl;
    }

    // Priority 3: Extract from post content
    const contentImage = this.extractImageFromContent(post);
    if (contentImage && this.isValidImageUrl(contentImage)) {
      console.log(`✅ Found image in content: ${contentImage}`);
      return contentImage;
    }

    // Priority 4: Generate placeholder as last resort
    const placeholderIndex = (post.id % 10) + 1;
    const fallbackUrl = `https://images.unsplash.com/photo-146723200${placeholderIndex.toString().padStart(4, "0")}?w=400&h=300&fit=crop&auto=format&q=80`;

    console.log(
      `⚠️ No real image found for post ${post.id}, using placeholder: ${fallbackUrl}`,
    );
    return fallbackUrl;
  }

  /**
   * Validate if URL is a proper image URL
   */
  private isValidImageUrl(url: string): boolean {
    if (!url || typeof url !== "string") return false;

    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname.toLowerCase();

      // Check for common image extensions
      const imageExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".gif",
        ".webp",
        ".avif",
        ".svg",
      ];
      return imageExtensions.some((ext) => pathname.endsWith(ext));
    } catch {
      return false;
    }
  }

  /**
   * Fetch featured media separately if _embed doesn't work
   */
  async getFeaturedMedia(mediaId: number): Promise<string | null> {
    if (!mediaId) return null;

    try {
      const url = this.buildApiUrl(`media/${mediaId}`, {
        _fields: "source_url,media_details,alt_text",
      });

      console.log(`Fetching media ${mediaId} from:`, url);
      const media = await this.fetchWithRetry(url);

      const imageUrl =
        media?.media_details?.sizes?.medium?.source_url ||
        media?.media_details?.sizes?.large?.source_url ||
        media?.source_url ||
        null;

      console.log(`Media ${mediaId} result:`, imageUrl);
      return imageUrl;
    } catch (error) {
      console.warn(`Failed to fetch media ${mediaId}:`, error);

      // Try alternative approach: construct direct image URL
      if (error instanceof Error && error.message.includes("Authentication")) {
        console.log(
          `Authentication required for media ${mediaId}, trying direct URL construction...`,
        );
        return this.constructDirectImageUrl(mediaId);
      }

      return null;
    }
  }

  /**
   * Try to construct direct image URL (fallback method)
   */
  private constructDirectImageUrl(mediaId: number): string | null {
    // This is a fallback approach - guessing the upload structure
    const baseUploadUrl = this.baseUrl.replace(
      "/wp-json",
      "/wp-content/uploads",
    );
    const currentYear = new Date().getFullYear();
    const currentMonth = String(new Date().getMonth() + 1).padStart(2, "0");

    // Common WordPress upload patterns
    const patterns = [
      `${baseUploadUrl}/${currentYear}/${currentMonth}/`,
      `${baseUploadUrl}/${currentYear}/`,
      `${baseUploadUrl}/`,
    ];

    // Return the most likely pattern - but this is just a guess
    // The actual implementation would need to test these URLs
    return `${patterns[0]}image-${mediaId}.jpg`; // This is speculative
  }

  /**
   * Alternative: Try to get image from post content or excerpt
   */
  private extractImageFromContent(post: WordPressPost): string | null {
    const content = post.content?.rendered || post.excerpt?.rendered || "";

    // Look for img tags in content
    const imgRegex = /<img[^>]+src=['"']([^'"']+)['"'][^>]*>/i;
    const match = content.match(imgRegex);

    if (match && match[1]) {
      console.log(`Found image in content: ${match[1]}`);
      return match[1];
    }

    return null;
  }

  /**
   * Build API URL with parameters
   */
  private buildApiUrl(
    endpoint: string,
    params: Record<string, string | number> = {},
  ): string {
    const url = new URL(`${this.baseUrl}/wp/v2/${endpoint}`);

    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value.toString());
    });

    return url.toString();
  }

  /**
   * Fetch with retry logic and timeout
   */
  private async fetchWithRetry(url: string, attempt: number = 1): Promise<any> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method: "GET",
        headers: this.getAuthHeaders(),
        signal: controller.signal,
        cache: "no-store", // Always get fresh data
      });

      clearTimeout(timeout);

      if (!response.ok) {
        // Enhanced error handling for authentication issues
        if (response.status === 401) {
          throw new Error(
            `Authentication required. Status: ${response.status}. Please check your WordPress credentials.`,
          );
        } else if (response.status === 403) {
          throw new Error(
            `Access forbidden. Status: ${response.status}. Check your WordPress user permissions.`,
          );
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      }

      return await response.json();
    } catch (error) {
      clearTimeout(timeout);

      // Don't retry authentication errors
      if (
        error instanceof Error &&
        (error.message.includes("Authentication") ||
          error.message.includes("forbidden"))
      ) {
        throw error;
      }

      if (attempt < this.maxRetries) {
        const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
        console.warn(
          `WordPress API retry ${attempt}/${this.maxRetries} in ${delay}ms`,
        );

        await new Promise((resolve) => setTimeout(resolve, delay));
        return this.fetchWithRetry(url, attempt + 1);
      }

      throw error;
    }
  }

  /**
   * Get blog posts from custom WordPress API endpoint (Optimized)
   * Returns 8 latest posts with featured_image_url - no parameters needed
   */
  async getBlogPostsFromCustomAPI(): Promise<BlogPost[]> {
    try {
      // Use custom endpoint that already includes featured_image_url
      const url = `${this.baseUrl.replace("/wp-json", "")}/wp-json/custom/v1/latest-posts`;

      console.log("🚀 Fetching posts from custom WordPress API:", url);

      const response = await fetch(url, {
        method: "GET",
        headers: this.getAuthHeaders(),
        cache: "no-store", // Always get fresh data
      });

      if (!response.ok) {
        throw new Error(
          `Custom API failed: ${response.status} ${response.statusText}`,
        );
      }

      const posts: BlogPost[] = await response.json();

      if (!Array.isArray(posts)) {
        throw new Error("Invalid custom API response format - expected array");
      }

      console.log(
        `📄 Successfully fetched ${posts.length} posts from custom API`,
      );

      // Posts already have featured_image_url, just add category if needed
      const enhancedPosts = posts.map((post): BlogPost => {
        // Custom API already provides featured_image_url
        const hasImage =
          post.featured_image_url &&
          !post.featured_image_url.includes("unsplash.com");

        console.log(`📝 Post ${post.id}: "${post.title.rendered}"`);
        console.log(
          `   🖼️ Image: ${hasImage ? "✅ Included" : "⚠️ Missing"} - ${post.featured_image_url || "None"}`,
        );
        console.log(`   📅 Date: ${post.date}`);

        return {
          ...post,
          category: post.category || "General", // Use existing or default
        };
      });

      const withImages = enhancedPosts.filter(
        (p) =>
          p.featured_image_url &&
          !p.featured_image_url.includes("unsplash.com"),
      ).length;

      console.log(
        `✅ Custom API processing complete: ${enhancedPosts.length} posts (${withImages} with images)`,
      );
      return enhancedPosts;
    } catch (error) {
      console.error("Custom WordPress API Error:", error);

      // Fallback to regular WordPress API if custom fails
      console.log("🔄 Falling back to regular WordPress API...");
      return this.getBlogPostsFromRegularAPI();
    }
  }

  /**
   * Fallback: Get blog posts from regular WordPress API (Old method)
   * Fixed to 8 latest posts - no parameters needed
   */
  async getBlogPostsFromRegularAPI(): Promise<BlogPost[]> {
    try {
      const url = this.buildApiUrl("posts", {
        per_page: 8, // Fixed: Always get 8 latest posts like custom API
        _embed: "1",
        status: "publish",
        orderby: "date",
        order: "desc",
        _fields:
          "id,title,excerpt,content,date,modified,link,featured_media,slug,yoast_head_json,_embedded.wp:featuredmedia,_embedded.wp:term",
      });

      console.log("🔄 Fetching from regular WordPress API:", url);

      const posts: WordPressPost[] = await this.fetchWithRetry(url);

      if (!Array.isArray(posts)) {
        throw new Error("Invalid API response format");
      }

      // Process with old logic (featured_media priority)
      const enhancedPosts = await Promise.all(
        posts.map(async (post): Promise<BlogPost> => {
          const featuredImageUrl = await this.getOptimizedImageUrlAsync(post);
          const category =
            post._embedded?.["wp:term"]?.[0]?.[0]?.name || "General";

          return {
            ...post,
            featured_image_url: featuredImageUrl,
            category,
          };
        }),
      );

      console.log(
        `✅ Regular API fallback complete: ${enhancedPosts.length} posts`,
      );
      return enhancedPosts;
    } catch (error) {
      console.error("Regular WordPress API Error:", error);
      throw error;
    }
  }

  /**
   * Main method: Get blog posts (uses optimized custom API first)
   * Returns 8 latest posts - no parameters needed as custom API is pre-configured
   */
  async getBlogPosts(): Promise<BlogPost[]> {
    // Primary: Use custom API endpoint with featured_image_url included
    return this.getBlogPostsFromCustomAPI();
  }

  /**
   * Get a single post by slug with proper featured_media priority
   */
  async getPostBySlug(slug: string): Promise<BlogPost | null> {
    try {
      const url = this.buildApiUrl("posts", {
        slug,
        _embed: "1",
        _fields:
          "id,title,excerpt,content,date,modified,link,featured_media,slug,yoast_head_json,_embedded.wp:featuredmedia,_embedded.wp:term",
      });

      const posts: WordPressPost[] = await this.fetchWithRetry(url);

      if (!Array.isArray(posts) || posts.length === 0) {
        return null;
      }

      const post = posts[0];

      // Use proper featured_media priority for single post
      const featuredImageUrl = await this.getOptimizedImageUrlAsync(post);

      return {
        ...post,
        featured_image_url: featuredImageUrl,
        category: post._embedded?.["wp:term"]?.[0]?.[0]?.name || "General",
      };
    } catch (error) {
      console.error("WordPress API Error:", error);
      return null;
    }
  }

  /**
   * Test WordPress connection
   */
  async testConnection(): Promise<boolean> {
    try {
      const url = `${this.baseUrl}/wp/v2/posts?per_page=1`;
      await this.fetchWithRetry(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Test WordPress authentication and permissions
   */
  async testAuthentication(): Promise<{
    authenticated: boolean;
    canAccessMedia: boolean;
    canAccessPosts: boolean;
    message: string;
  }> {
    const result = {
      authenticated: false,
      canAccessMedia: false,
      canAccessPosts: false,
      message: "Unknown error",
    };

    try {
      // Test basic posts access
      const postsUrl = `${this.baseUrl}/wp/v2/posts?per_page=1`;
      await this.fetchWithRetry(postsUrl);
      result.canAccessPosts = true;
      result.message = "Posts access: OK";
    } catch (error) {
      if (error instanceof Error) {
        result.message = `Posts access error: ${error.message}`;
        if (error.message.includes("Authentication")) {
          result.message += " - Authentication required";
          return result;
        }
      }
    }

    try {
      // Test media access
      const mediaUrl = `${this.baseUrl}/wp/v2/media?per_page=1`;
      await this.fetchWithRetry(mediaUrl);
      result.canAccessMedia = true;
      result.authenticated = true;
      result.message = "Full access: OK";
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes("Authentication")) {
          result.message = "Media access requires authentication";
        } else if (error.message.includes("forbidden")) {
          result.message = "Media access forbidden - check permissions";
        }
      }
    }

    return result;
  }

  /**
   * Test custom WordPress API endpoint
   */
  async testCustomAPI(): Promise<{
    success: boolean;
    endpoint: string;
    postsCount: number;
    hasImages: number;
    message: string;
    samplePost?: {
      id: number;
      title: string;
      image?: string;
      date: string;
    };
  }> {
    const endpoint = `${this.baseUrl.replace("/wp-json", "")}/wp-json/custom/v1/latest-posts`;

    try {
      console.log(`🧪 Testing Custom API: ${endpoint}`);

      const response = await fetch(endpoint, {
        method: "GET",
        headers: this.getAuthHeaders(),
        cache: "no-store",
      });

      if (!response.ok) {
        return {
          success: false,
          endpoint,
          postsCount: 0,
          hasImages: 0,
          message: `Failed: ${response.status} ${response.statusText}`,
        };
      }

      const posts: BlogPost[] = await response.json();

      if (!Array.isArray(posts)) {
        return {
          success: false,
          endpoint,
          postsCount: 0,
          hasImages: 0,
          message: "Invalid response format - not an array",
        };
      }

      const withImages = posts.filter(
        (p) =>
          p.featured_image_url &&
          !p.featured_image_url.includes("unsplash.com"),
      ).length;

      return {
        success: true,
        endpoint,
        postsCount: posts.length,
        hasImages: withImages,
        message: `Successfully fetched ${posts.length} posts (${withImages} with real images)`,
        samplePost: posts[0]
          ? {
              id: posts[0].id,
              title: posts[0].title.rendered,
              image: posts[0].featured_image_url,
              date: posts[0].date,
            }
          : undefined,
      };
    } catch (error) {
      return {
        success: false,
        endpoint,
        postsCount: 0,
        hasImages: 0,
        message: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }
}

// Default WordPress API instance
export const wpApi = new WordPressAPI(
  process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://bmmc.vn/wp-json",
  {
    apiKey: process.env.WORDPRESS_API_KEY,
    username: process.env.WORDPRESS_API_USERNAME,
    password: process.env.WORDPRESS_API_PASSWORD,
  },
);

// Helper functions - all return 8 latest posts, no parameters needed
export const getBlogPosts = () => wpApi.getBlogPosts(); // Uses custom API with featured_image_url included (8 posts)

export const getBlogPostsCustomAPI = () => wpApi.getBlogPostsFromCustomAPI(); // Explicitly use custom API (8 posts)

export const getBlogPostsRegularAPI = () => wpApi.getBlogPostsFromRegularAPI(); // Fallback to regular API with featured_media logic (8 posts)

// Factory function to create authenticated instance
export const createAuthenticatedWordPressAPI = (credentials: {
  apiKey?: string;
  username?: string;
  password?: string;
  baseUrl?: string;
}) => {
  return new WordPressAPI(
    credentials.baseUrl ||
      process.env.NEXT_PUBLIC_WORDPRESS_API_URL ||
      "https://bmmc.vn/wp-json",
    {
      apiKey: credentials.apiKey,
      username: credentials.username,
      password: credentials.password,
    },
  );
};

// Cache utilities
export class WordPressCache {
  private static readonly CACHE_PREFIX = "bmmc_wp_";
  private static readonly DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes

  static get<T>(key: string): T | null {
    if (typeof window === "undefined") return null;

    try {
      const cached = localStorage.getItem(this.CACHE_PREFIX + key);
      if (!cached) return null;

      const { data, timestamp, ttl } = JSON.parse(cached);
      const isExpired = Date.now() - timestamp > ttl;

      if (isExpired) {
        this.remove(key);
        return null;
      }

      return data;
    } catch {
      this.remove(key);
      return null;
    }
  }

  static set<T>(key: string, data: T, ttl: number = this.DEFAULT_TTL): void {
    if (typeof window === "undefined") return;

    try {
      const cacheData = {
        data,
        timestamp: Date.now(),
        ttl,
      };
      localStorage.setItem(this.CACHE_PREFIX + key, JSON.stringify(cacheData));
    } catch (error) {
      console.warn("Failed to cache data:", error);
    }
  }

  static remove(key: string): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(this.CACHE_PREFIX + key);
  }

  static clear(): void {
    if (typeof window === "undefined") return;

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith(this.CACHE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  }
}
