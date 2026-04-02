/**
 * WordPress Self-Hosted API Testing Examples
 * Copy and paste these into browser console to test your WordPress API
 */

// ==== BASIC API TESTING (No Authentication) ====

// 1. Test if WordPress REST API is accessible
async function testWordPressBasic() {
  try {
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=3&_embed=1",
    );
    const data = await response.json();

    console.log("API Response Status:", response.status);
    console.log("Posts found:", data.length);

    if (data.length > 0) {
      console.log("Sample post:", {
        id: data[0].id,
        title: data[0].title.rendered,
        featured_media: data[0].featured_media,
        has_embedded_media: !!data[0]._embedded?.["wp:featuredmedia"]?.[0],
      });

      // Check for images
      const post = data[0];
      if (post._embedded?.["wp:featuredmedia"]?.[0]) {
        const media = post._embedded["wp:featuredmedia"][0];
        console.log("Image URLs found:", {
          original: media.source_url,
          medium: media.media_details?.sizes?.medium?.source_url,
          large: media.media_details?.sizes?.large?.source_url,
        });
      }
    }

    return data;
  } catch (error) {
    console.error("API test failed:", error);
  }
}

// ==== AUTHENTICATION TESTING ====

// 2. Test with Application Password (Most Common for Self-Hosted)
async function testWordPressAuth(username, applicationPassword) {
  const credentials = btoa(`${username}:${applicationPassword}`);

  try {
    // Test posts access
    const postsResponse = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=2&_embed=1",
      {
        headers: {
          Authorization: `Basic ${credentials}`,
          Accept: "application/json",
        },
      },
    );

    console.log("Posts with auth - Status:", postsResponse.status);

    if (postsResponse.ok) {
      const posts = await postsResponse.json();
      console.log("✅ Successfully fetched posts with authentication");
      console.log("Posts count:", posts.length);
    } else {
      console.log("❌ Authentication failed for posts");
    }

    // Test media access (usually requires auth)
    const mediaResponse = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/media?per_page=2",
      {
        headers: {
          Authorization: `Basic ${credentials}`,
          Accept: "application/json",
        },
      },
    );

    console.log("Media with auth - Status:", mediaResponse.status);

    if (mediaResponse.ok) {
      const media = await mediaResponse.json();
      console.log("✅ Successfully accessed media with authentication");
      console.log("Media count:", media.length);
      if (media.length > 0) {
        console.log("Sample media:", {
          id: media[0].id,
          source_url: media[0].source_url,
          alt_text: media[0].alt_text,
        });
      }
    } else {
      console.log("❌ Could not access media even with authentication");
    }
  } catch (error) {
    console.error("Auth test failed:", error);
  }
}

// ==== COMPREHENSIVE IMAGE TESTING ====

// 3. Test all image-getting strategies for a specific post
async function testPostImages(postId, credentials = null) {
  const headers = {
    Accept: "application/json",
  };

  if (credentials) {
    headers["Authorization"] =
      `Basic ${btoa(`${credentials.username}:${credentials.password}`)}`;
  }

  try {
    // Get post with embedded data
    const response = await fetch(
      `https://bmmc.vn/wp-json/wp/v2/posts/${postId}?_embed=1`,
      { headers },
    );
    const post = await response.json();

    console.log(`🔍 Testing images for post: "${post.title.rendered}"`);
    console.log(`📷 Featured Media ID: ${post.featured_media}`);

    // Strategy 1: Yoast SEO image
    if (post.yoast_head_json?.og_image?.[0]?.url) {
      console.log(
        "✅ Strategy 1 - Yoast SEO image:",
        post.yoast_head_json.og_image[0].url,
      );
    } else {
      console.log("❌ Strategy 1 - No Yoast SEO image");
    }

    // Strategy 2: Embedded media
    if (post._embedded?.["wp:featuredmedia"]?.[0]) {
      const media = post._embedded["wp:featuredmedia"][0];
      console.log("✅ Strategy 2 - Embedded media found:");
      console.log("   Original:", media.source_url);
      console.log("   Medium:", media.media_details?.sizes?.medium?.source_url);
      console.log("   Large:", media.media_details?.sizes?.large?.source_url);
    } else {
      console.log("❌ Strategy 2 - No embedded media");
    }

    // Strategy 3: Direct media fetch
    if (post.featured_media) {
      try {
        const mediaResponse = await fetch(
          `https://bmmc.vn/wp-json/wp/v2/media/${post.featured_media}`,
          { headers },
        );
        if (mediaResponse.ok) {
          const media = await mediaResponse.json();
          console.log("✅ Strategy 3 - Direct media fetch:", media.source_url);
        } else {
          console.log(
            `❌ Strategy 3 - Direct media fetch failed (${mediaResponse.status})`,
          );
        }
      } catch (error) {
        console.log("❌ Strategy 3 - Direct media fetch error:", error.message);
      }
    }

    // Strategy 4: Extract from content
    const content = post.content.rendered;
    const imgMatch = content.match(/<img[^>]+src=['"']([^'"']+)['"'][^>]*>/i);
    if (imgMatch) {
      console.log("✅ Strategy 4 - Image found in content:", imgMatch[1]);
    } else {
      console.log("❌ Strategy 4 - No image in content");
    }
  } catch (error) {
    console.error("Image test failed:", error);
  }
}

// ==== USAGE EXAMPLES ====
console.log(`
🧪 WordPress Self-Hosted API Testing Tools Loaded!

Quick tests you can run:

1. Basic connectivity:
   testWordPressBasic()

2. Test authentication (replace with your credentials):
   testWordPressAuth('your_username', 'your_application_password')

3. Test specific post images:
   testPostImages(123) // replace 123 with actual post ID
   
   // Or with auth:
   testPostImages(123, {username: 'your_username', password: 'your_app_password'})

Examples for bmmc.vn:
- testWordPressBasic()
- testWordPressAuth('bmmc', '123@123Cc')
- testPostImages(50, {username: 'bmmc', password: '123@123Cc'})
`);

// Export functions for easy access
window.testWordPressBasic = testWordPressBasic;
window.testWordPressAuth = testWordPressAuth;
window.testPostImages = testPostImages;
