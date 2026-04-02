/**
 * Test WordPress credentials for bmmc.vn
 * Copy paste this into browser console to test your credentials
 */

// Test credentials from your .env.local
const testCurrentCredentials = async () => {
  console.log("🧪 Testing bmmc.vn WordPress API credentials...");

  const credentials = {
    username: "bmmc",
    password: "123@123Cc",
    apiKey: "sNdl i9wO 2cRn 5TNC IblL Aq3x",
  };

  // Test 1: Basic Auth (Username + Application Password)
  console.log("1. Testing Basic Auth (Application Password)...");
  try {
    const basicAuth = btoa(`${credentials.username}:${credentials.password}`);
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=2&_embed=1",
      {
        headers: {
          Authorization: `Basic ${basicAuth}`,
          Accept: "application/json",
        },
      },
    );

    console.log(`   Status: ${response.status}`);
    if (response.ok) {
      const data = await response.json();
      console.log("   ✅ Basic Auth SUCCESS - Posts fetched:", data.length);
      console.log("   📝 Sample post:", data[0]?.title?.rendered);
    } else {
      console.log(
        `   ❌ Basic Auth FAILED - ${response.status} ${response.statusText}`,
      );
    }
  } catch (error) {
    console.log("   ❌ Basic Auth ERROR:", error.message);
  }

  // Test 2: API Key (Bearer Token)
  console.log("2. Testing API Key (Bearer Token)...");
  try {
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=2&_embed=1",
      {
        headers: {
          Authorization: `Bearer ${credentials.apiKey}`,
          Accept: "application/json",
        },
      },
    );

    console.log(`   Status: ${response.status}`);
    if (response.ok) {
      const data = await response.json();
      console.log("   ✅ API Key SUCCESS - Posts fetched:", data.length);
    } else {
      console.log(
        `   ❌ API Key FAILED - ${response.status} ${response.statusText}`,
      );
    }
  } catch (error) {
    console.log("   ❌ API Key ERROR:", error.message);
  }

  // Test 3: No Auth (Public access)
  console.log("3. Testing No Authentication (Public)...");
  try {
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/posts?per_page=2&_embed=1",
    );

    console.log(`   Status: ${response.status}`);
    if (response.ok) {
      const data = await response.json();
      console.log("   ✅ Public Access SUCCESS - Posts fetched:", data.length);

      // Check if images are available
      if (data[0]?._embedded?.["wp:featuredmedia"]?.[0]) {
        console.log("   🖼️ Images available without auth!");
        console.log(
          "   📷 Sample image:",
          data[0]._embedded["wp:featuredmedia"][0].source_url,
        );
      } else {
        console.log("   ⚠️ No embedded images - may need authentication");
      }
    } else {
      console.log(
        `   ❌ Public Access FAILED - ${response.status} ${response.statusText}`,
      );
    }
  } catch (error) {
    console.log("   ❌ Public Access ERROR:", error.message);
  }

  console.log("🎉 Credential testing completed!");
};

// Test media endpoint specifically
const testMediaEndpoint = async () => {
  console.log("🖼️ Testing media endpoint access...");

  const credentials = {
    username: "bmmc",
    password: "123@123Cc",
  };

  const basicAuth = btoa(`${credentials.username}:${credentials.password}`);

  try {
    const response = await fetch(
      "https://bmmc.vn/wp-json/wp/v2/media?per_page=3",
      {
        headers: {
          Authorization: `Basic ${basicAuth}`,
          Accept: "application/json",
        },
      },
    );

    console.log(`Media endpoint status: ${response.status}`);
    if (response.ok) {
      const media = await response.json();
      console.log("✅ Media endpoint accessible - Media count:", media.length);
      if (media.length > 0) {
        console.log("📷 Sample media URLs:");
        media.forEach((item, i) => {
          console.log(`   ${i + 1}. ${item.source_url}`);
        });
      }
    } else {
      console.log("❌ Media endpoint access denied");
    }
  } catch (error) {
    console.log("❌ Media endpoint error:", error.message);
  }
};

// Quick WordPress info check
const checkWordPressInfo = async () => {
  console.log("ℹ️ Checking WordPress installation info...");

  try {
    const response = await fetch("https://bmmc.vn/wp-json/");
    const info = await response.json();

    console.log("WordPress Info:");
    console.log("   🏠 Site Name:", info.name);
    console.log("   📝 Description:", info.description);
    console.log("   🔧 WordPress Version:", info.version || "Unknown");
    console.log("   🌐 URL:", info.url);
    console.log("   📊 Namespaces available:", info.namespaces.join(", "));
  } catch (error) {
    console.log("❌ Failed to get WordPress info:", error.message);
  }
};

console.log(`
🧪 WordPress bmmc.vn Credential Testing Tools

Available commands:
1. testCurrentCredentials() - Test all your current credentials
2. testMediaEndpoint() - Test media endpoint specifically  
3. checkWordPressInfo() - Get WordPress installation info

Quick test: testCurrentCredentials()
`);

// Export to global scope
window.testCurrentCredentials = testCurrentCredentials;
window.testMediaEndpoint = testMediaEndpoint;
window.checkWordPressInfo = checkWordPressInfo;
