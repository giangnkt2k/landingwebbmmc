/**
 * Next.js API Route for WordPress integration
 * Helps avoid CORS issues and adds caching
 *
 * Usage: GET /api/wordpress/posts?limit=8
 */
import { NextRequest, NextResponse } from "next/server";
import { WordPressAPI, WordPressCache } from "@/lib/wordpress-api";

const wpApi = new WordPressAPI();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "8");
  const cacheKey = `posts_${limit}`;

  try {
    // Check cache first
    const cached = WordPressCache.get(cacheKey);
    if (cached) {
      return NextResponse.json({
        success: true,
        data: cached,
        source: "cache",
      });
    }

    // Fetch from WordPress
    const posts = await wpApi.getBlogPosts(limit);

    // Cache the result
    WordPressCache.set(cacheKey, posts, 5 * 60 * 1000); // 5 minutes

    return NextResponse.json({
      success: true,
      data: posts,
      source: "api",
    });
  } catch (error) {
    console.error("WordPress API Route Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        data: [],
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  // Clear cache endpoint
  const { action } = await request.json();

  if (action === "clearCache") {
    WordPressCache.clear();
    return NextResponse.json({ success: true, message: "Cache cleared" });
  }

  return NextResponse.json(
    { success: false, message: "Invalid action" },
    { status: 400 },
  );
}
