/**
 * WordPress API Debug Utilities for Self-Hosted WordPress
 * Helper functions to test and debug WordPress self-hosted API integration
 */

import { wpApi, createAuthenticatedWordPressAPI } from "@/lib/wordpress-api";

export const debugWordPressSelfHosted = async (credentials?: {
  apiKey?: string;
  username?: string;
  password?: string;
}) => {
  console.log("🔍 Starting WordPress Self-Hosted API Debug for bmmc.vn...");

  // Use authenticated API if credentials provided
  const api = credentials
    ? createAuthenticatedWordPressAPI(credentials)
    : wpApi;

  try {
    // Test basic connectivity
    console.log("1. Testing basic API connectivity...");
    console.log(`   🌐 Base URL: ${wpApi["baseUrl"]}`);
    console.log(`   🔐 Has credentials: ${!!credentials}`);

    // Test posts endpoint
    console.log("2. Testing posts endpoint...");

    try {
      const testUrl = `${wpApi["baseUrl"]}/wp/v2/posts?per_page=3&_embed=1&_fields=id,title,featured_media,_embedded`;
      console.log(`   📡 Request URL: ${testUrl}`);

      const posts = await api.getBlogPosts();
      console.log(
        `✅ Successfully fetched ${posts.length} posts (8 latest from custom API)`,
      );

      // Analyze each post's image data
      posts.forEach((post, index) => {
        console.log(`📝 Post ${index + 1}: "${post.title.rendered}"`);
        console.log(`   🆔 ID: ${post.id}`);
        console.log(
          `   🖼️ Featured Media ID: ${post.featured_media || "None"}`,
        );
        console.log(`   📷 Image URL: ${post.featured_image_url}`);
        console.log(`   📂 Category: ${post.category}`);
        console.log(`   🔗 Post Link: ${post.link}`);

        // Check embedded media data
        if (post._embedded?.["wp:featuredmedia"]) {
          const media = post._embedded["wp:featuredmedia"][0];
          console.log(`   📸 Embedded Media Details:`);
          console.log(`      🔗 Source URL: ${media.source_url || "N/A"}`);
          console.log(
            `      📐 Sizes available: ${Object.keys(media.media_details?.sizes || {}).join(", ")}`,
          );

          if (media.media_details?.sizes?.medium) {
            console.log(
              `      🎯 Medium size: ${media.media_details.sizes.medium.source_url}`,
            );
          }
        } else {
          console.log(`   ❌ No embedded media found`);
        }
        console.log("   " + "-".repeat(50));
      });
    } catch (error) {
      console.error("❌ Posts endpoint test failed:", error);

      if (error instanceof Error) {
        if (
          error.message.includes("401") ||
          error.message.includes("Authentication")
        ) {
          console.log(
            "💡 TIP: This might require authentication. Try providing credentials:",
          );
          console.log("   - Username: Your WordPress admin username");
          console.log(
            "   - Password: Application Password (not your regular password)",
          );
        } else if (error.message.includes("404")) {
          console.log(
            "💡 TIP: Check if the WordPress REST API is enabled on bmmc.vn",
          );
        } else if (error.message.includes("CORS")) {
          console.log(
            "💡 TIP: CORS issue - may need to configure WordPress CORS plugin",
          );
        }
      }
    }

    // Test media endpoint directly if we have a featured_media ID
    if (credentials) {
      console.log("3. Testing direct media access...");
      const authTest = await api.testAuthentication();
      console.log(
        `   🔓 Authentication Status: ${authTest.authenticated ? "SUCCESS" : "FAILED"}`,
      );
      console.log(
        `   📝 Posts Access: ${authTest.canAccessPosts ? "YES" : "NO"}`,
      );
      console.log(
        `   🖼️ Media Access: ${authTest.canAccessMedia ? "YES" : "NO"}`,
      );
      console.log(`   💬 Message: ${authTest.message}`);
    }

    console.log("🎉 WordPress Self-Hosted API Debug completed!");
  } catch (error) {
    console.error("❌ WordPress Debug failed:", error);

    // Provide helpful troubleshooting tips
    console.log("🔧 Troubleshooting tips:");
    console.log("1. Check if bmmc.vn is accessible");
    console.log("2. Verify WordPress REST API is enabled");
    console.log("3. Test URL in browser: https://bmmc.vn/wp-json/wp/v2/posts");
    console.log("4. For private content, ensure you have proper credentials");

    throw error;
  }
};
// Simplified debug function exports for browser console
export const debugWP = debugWordPressSelfHosted;

export const testBmmcAPI = async () => {
  console.log("🧪 Quick test for bmmc.vn WordPress API...");

  try {
    // Test without authentication first
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=1&_embed=1",
    );
    const data = await response.json();

    if (response.ok && Array.isArray(data) && data.length > 0) {
      console.log("✅ API is accessible without authentication");
      console.log("📄 Sample post data:", data[0]);
      return { success: true, needsAuth: false, data };
    } else {
      console.log("⚠️ API accessible but returned unexpected data");
      return { success: false, needsAuth: true, data };
    }
  } catch (error) {
    console.log("❌ API not accessible:", error);
    return { success: false, error };
  }
};

// Quick test for custom WordPress API endpoint
export const testCustomAPI = async () => {
  console.log("🚀 Testing Custom WordPress API...");

  try {
    const result = await wpApi.testCustomAPI();

    console.log("📊 Custom API Test Results:");
    console.log(`   ✅ Success: ${result.success ? "YES" : "NO"}`);
    console.log(`   🔗 Endpoint: ${result.endpoint}`);
    console.log(`   📄 Posts Count: ${result.postsCount}`);
    console.log(`   🖼️ Posts with Images: ${result.hasImages}`);
    console.log(`   💬 Message: ${result.message}`);

    if (result.samplePost) {
      console.log("📝 Sample Post:");
      console.log(`   ID: ${result.samplePost.id}`);
      console.log(`   Title: ${result.samplePost.title}`);
      console.log(`   Image: ${result.samplePost.image || "None"}`);
      console.log(`   Date: ${result.samplePost.date}`);
    }

    return result;
  } catch (error) {
    console.error("❌ Custom API test failed:", error);
    return { success: false, error };
  }
};

// Test both APIs for comparison
export const compareAPIs = async () => {
  console.log("🔍 Comparing WordPress APIs...");

  try {
    console.log("1️⃣ Testing Custom API...");
    const customResult = await testCustomAPI();

    console.log("2️⃣ Testing Regular API...");
    const regularResult = await testWordPressAuth({
      username: "bmmc",
      password: "123@123Cc",
    });

    console.log("📊 Comparison Summary:");
    console.log(
      `   Custom API: ${customResult.success ? "✅ Success" : "❌ Failed"} - ${customResult.postsCount || 0} posts`,
    );
    console.log(
      `   Regular API: ${regularResult.authenticated ? "✅ Success" : "❌ Failed"}`,
    );
    console.log(
      `   Recommendation: ${customResult.success ? "Use Custom API 🚀" : "Use Regular API 📡"}`,
    );

    return { custom: customResult, regular: regularResult };
  } catch (error) {
    console.error("❌ API comparison failed:", error);
  }
};
export const testWordPressAuth = async (credentials: {
  apiKey?: string;
  username?: string;
  password?: string;
}) => {
  console.log("🔐 Testing WordPress Self-Hosted Authentication...");
  console.log("Credentials provided:", {
    hasApiKey: !!credentials.apiKey,
    hasUsername: !!credentials.username,
    hasPassword: !!credentials.password,
  });

  const api = createAuthenticatedWordPressAPI(credentials);

  try {
    const authResult = await api.testAuthentication();

    console.log("📊 Authentication Results:");
    console.log(
      `   ✅ Posts Access: ${authResult.canAccessPosts ? "SUCCESS" : "FAILED"}`,
    );
    console.log(
      `   ✅ Media Access: ${authResult.canAccessMedia ? "SUCCESS" : "FAILED"}`,
    );
    console.log(
      `   🔓 Authenticated: ${authResult.authenticated ? "YES" : "NO"}`,
    );
    console.log(`   📝 Message: ${authResult.message}`);

    if (authResult.authenticated) {
      console.log("🎉 Authentication successful! Testing posts fetch...");
      try {
        const posts = await api.getBlogPosts();
        console.log(
          `✅ Successfully fetched ${posts.length} posts with authentication (8 latest)`,
        );
        posts.forEach((post, i) => {
          console.log(`   📝 Post ${i + 1}: ${post.title.rendered}`);
          console.log(`   🖼️ Image: ${post.featured_image_url}`);
        });
      } catch (fetchError) {
        console.log(
          "❌ Failed to fetch posts despite successful auth:",
          fetchError,
        );
      }
    }

    return authResult;
  } catch (error) {
    console.error("❌ Authentication test failed:", error);

    // Provide specific guidance based on error type
    if (error instanceof Error) {
      if (error.message.includes("401")) {
        console.log(
          "💡 TIP: Invalid credentials. Check username and application password.",
        );
      } else if (error.message.includes("403")) {
        console.log("💡 TIP: Valid credentials but insufficient permissions.");
      } else if (error.message.includes("404")) {
        console.log("💡 TIP: WordPress REST API might not be enabled.");
      }
    }

    throw error;
  }
};

// Global helper for browsers (can be called from console)
if (typeof window !== "undefined") {
  (window as any).debugWordPress = debugWP;
  (window as any).testBmmcAPI = testBmmcAPI;
  (window as any).testWPAuth = testWordPressAuth;
  (window as any).testCustomAPI = testCustomAPI;
  (window as any).compareAPIs = compareAPIs;

  console.log(`
🧪 WordPress API Testing Tools Updated!

Available commands:
1. testCustomAPI() - Test new custom endpoint ⚡
2. compareAPIs() - Compare custom vs regular API 📊
3. debugWordPress() - Full API debugging
4. testBmmcAPI() - Quick connectivity test
5. testWPAuth(credentials) - Test authentication

Quick start: testCustomAPI()
  `);
}

export const testImageUrls = (posts: any[]) => {
  console.log("🖼️  Testing image URLs...");

  posts.forEach((post, index) => {
    if (post.featured_image_url) {
      const img = new Image();
      img.onload = () => {
        console.log(
          `✅ Image ${index + 1} loaded successfully: ${post.featured_image_url}`,
        );
      };
      img.onerror = () => {
        console.log(
          `❌ Image ${index + 1} failed to load: ${post.featured_image_url}`,
        );
      };
      img.src = post.featured_image_url;
    }
  });
};

export const getWordPressInfo = () => {
  console.log("ℹ️ WordPress API Configuration:");
  console.log(`   Base URL: ${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}`);
  console.log(
    `   Full API URL: ${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp/v2/posts`,
  );

  if (typeof window !== "undefined") {
    fetch(`${process.env.NEXT_PUBLIC_WORDPRESS_API_URL}/wp/v2/posts?per_page=1`)
      .then((response) => response.json())
      .then((data) => {
        console.log("📊 Sample WordPress response:", data[0]);
      })
      .catch((error) => {
        console.error("❌ Failed to fetch sample:", error);
      });
  }
};

// Browser console helper
// if (typeof window !== "undefined") {
//   // (window as any).debugWP = debugWordPressAPI;
//   (window as any).testAuth = testWordPressAuth;
//   (window as any).testImages = testImageUrls;
//   (window as any).wpInfo = getWordPressInfo;

//   console.log(debugWP());
// }
