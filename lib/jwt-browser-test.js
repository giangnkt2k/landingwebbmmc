/**
 * Browser JWT Test Functions
 * Copy và paste vào browser console của bmmc.vn
 */

// Test JWT Authentication từ browser
window.testJWT = async function () {
  console.log("🔐 Testing JWT Authentication...\n");

  const USERNAME = "bmmc";
  const PASSWORD = "sNdl i9wO 2cRn 5TNC IblL Aq3x";

  try {
    // Get JWT Token
    console.log("📋 Step 1: Getting JWT Token...");
    const tokenResponse = await fetch("/wp-json/jwt-auth/v1/token", {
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
      const error = await tokenResponse.json();
      console.error("❌ Token Error:", error);
      return;
    }

    const tokenData = await tokenResponse.json();
    const jwtToken = tokenData.token;

    console.log("✅ JWT Token received!");
    console.log("🎯 Token:", jwtToken.substring(0, 50) + "...");
    console.log("👤 User:", tokenData.user_display_name);

    // Test authenticated call
    console.log("\n📋 Step 2: Testing authenticated API...");
    const postsResponse = await fetch(
      "/wp-json/wp/v2/posts?per_page=1&_embed=1",
      {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          Accept: "application/json",
        },
      },
    );

    if (postsResponse.ok) {
      const posts = await postsResponse.json();
      console.log("✅ Authenticated call successful!");
      console.log("📝 Posts found:", posts.length);
    }

    // Copy token to clipboard
    await navigator.clipboard.writeText(jwtToken);
    console.log("📋 Token copied to clipboard!");

    console.log("\n🎯 Update .env.local với:");
    console.log(`WORDPRESS_API_KEY=${jwtToken}`);

    return jwtToken;
  } catch (error) {
    console.error("❌ JWT Error:", error);
  }
};

// Quick JWT info
window.jwtInfo = function () {
  console.log("🔐 JWT Authentication Setup Info:");
  console.log("");
  console.log("1. Cài plugin: JWT Authentication for WP-API");
  console.log("2. Check wp-config.php có JWT_AUTH_SECRET_KEY");
  console.log("3. Run: testJWT()");
  console.log("4. Copy JWT token vào .env.local");
  console.log("");
  console.log("Test endpoints:");
  console.log("- Get token: /wp-json/jwt-auth/v1/token");
  console.log("- Validate: /wp-json/jwt-auth/v1/token/validate");
  console.log("");
};
