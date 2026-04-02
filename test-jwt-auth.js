/**
 * JWT Authentication Test Script for BMMC WordPress
 * Run this with: node test-jwt-auth.js
 */

const fetch = require("node-fetch");

const BASE_URL = "https://bmmc.vn/wp-json";
const USERNAME = "bmmc";
const PASSWORD = "123@123Cc";

console.log("🔐 Testing JWT Authentication for BMMC WordPress...\n");

async function testJWTAuth() {
  try {
    // Step 1: Get JWT Token
    console.log("📋 Step 1: Getting JWT Token...");
    const tokenResponse = await fetch(`${BASE_URL}/jwt-auth/v1/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: USERNAME,
        password: PASSWORD,
      }),
    });

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.log("❌ JWT Token Error:", tokenResponse.status, errorText);

      console.log("\n🔧 Possible Issues:");
      console.log("   - JWT plugin not installed or activated");
      console.log("   - JWT_AUTH_SECRET_KEY not set in wp-config.php");
      console.log("   - Wrong username/password");
      console.log("   - WordPress REST API disabled");

      return;
    }

    const tokenData = await tokenResponse.json();
    const jwtToken = tokenData.token;

    console.log("✅ JWT Token received successfully!");
    console.log(
      "🎯 Token (first 50 chars):",
      jwtToken.substring(0, 50) + "...",
    );
    console.log("👤 User:", tokenData.user_display_name);
    console.log("📧 Email:", tokenData.user_email);

    // Step 2: Test token validation
    console.log("\n📋 Step 2: Validating JWT Token...");
    const validateResponse = await fetch(
      `${BASE_URL}/jwt-auth/v1/token/validate`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      },
    );

    if (validateResponse.ok) {
      const validateData = await validateResponse.json();
      console.log("✅ Token validation successful!");
      console.log("📊 Token Status:", validateData);
    } else {
      console.log("❌ Token validation failed:", validateResponse.status);
    }

    // Step 3: Test authenticated API call
    console.log("\n📋 Step 3: Testing authenticated API call...");
    const postsResponse = await fetch(
      `${BASE_URL}/wp/v2/posts?per_page=1&_embed=1`,
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          Accept: "application/json",
        },
      },
    );

    if (postsResponse.ok) {
      const posts = await postsResponse.json();
      console.log("✅ Authenticated API call successful!");
      console.log("📝 Retrieved", posts.length, "posts");
      if (posts.length > 0) {
        console.log("📰 First post title:", posts[0].title.rendered);
      }
    } else {
      console.log("❌ Authenticated API call failed:", postsResponse.status);
    }

    // Step 4: Show .env.local update instructions
    console.log("\n🎯 SUCCESS! Update your .env.local file:");
    console.log("━".repeat(60));
    console.log(`WORDPRESS_API_KEY=${jwtToken}`);
    console.log("━".repeat(60));
  } catch (error) {
    console.error("❌ JWT Test Error:", error.message);
    console.log("\n🔧 Troubleshooting:");
    console.log("   - Check WordPress admin can be accessed");
    console.log("   - Verify JWT plugin is installed and activated");
    console.log("   - Confirm wp-config.php has JWT_AUTH_SECRET_KEY");
    console.log("   - Test basic API: https://bmmc.vn/wp-json/wp/v2/posts");
  }
}

// Run the test
testJWTAuth();
