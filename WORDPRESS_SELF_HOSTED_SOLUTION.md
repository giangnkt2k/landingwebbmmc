# 🚀 Hướng dẫn hoàn chỉnh: Lấy ảnh từ WordPress Self-Hosted API

## 🎯 Tóm tắt vấn đề

Bạn đang gặp khó khăn khi lấy ảnh từ WordPress self-hosted API (bmmc.vn). Đây là hướng dẫn chi tiết để giải quyết.

## 📊 Sự khác biệt quan trọng

| WordPress.com API          | WordPress Self-Hosted API       |
| -------------------------- | ------------------------------- |
| `public-api.wordpress.com` | `yoursite.com/wp-json`          |
| OAuth2 token required      | Basic Auth/Application Password |
| Centralized                | Self-managed                    |

## 🔧 Giải pháp từng bước

### Bước 1: Kiểm tra API có hoạt động không

```bash
# Test trực tiếp trong browser
https://bmmc.vn/wp-json/wp/v2/posts?per_page=3&_embed=1
```

**Hoặc dùng JavaScript console:**

```javascript
// Copy vào browser console của trang web
fetch("https://bmmc.vn/wp-json/wp/v2/posts?per_page=3&_embed=1")
  .then((r) => r.json())
  .then((data) => console.log("Posts:", data));
```

### Bước 2: Tạo Application Password (Nếu cần authentication)

1. **Vào WordPress Admin** → Users → Your Profile
2. **Scroll xuống** "Application Passwords"
3. **Tạo password mới** cho ứng dụng
4. **Lưu lại** username và application password

### Bước 3: Code implementation hiệu quả

```javascript
// Cách lấy posts với ảnh tối ưu
async function getWordPressPostsWithImages() {
  const url =
    "https://bmmc.vn/wp-json/wp/v2/posts?" +
    new URLSearchParams({
      _embed: "1", // Bao gồm featured media
      per_page: "8", // Số lượng posts
      _fields: "id,title,excerpt,date,link,featured_media,_embedded",
      orderby: "date",
      order: "desc",
      status: "publish",
    });

  // Thêm authentication nếu cần
  const headers = {
    Accept: "application/json",
  };

  // Nếu cần authentication
  if (needsAuth) {
    headers["Authorization"] = "Basic " + btoa("username:app_password");
  }

  const response = await fetch(url, { headers });
  const posts = await response.json();

  return posts.map((post) => ({
    ...post,
    featured_image_url: getOptimizedImage(post),
  }));
}

// Hàm lấy ảnh theo thứ tự ưu tiên
function getOptimizedImage(post) {
  // 1. Embedded medium size (perfect for cards)
  if (
    post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.medium
      ?.source_url
  ) {
    return post._embedded["wp:featuredmedia"][0].media_details.sizes.medium
      .source_url;
  }

  // 2. Embedded large size
  if (
    post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes?.large
      ?.source_url
  ) {
    return post._embedded["wp:featuredmedia"][0].media_details.sizes.large
      .source_url;
  }

  // 3. Embedded original
  if (post._embedded?.["wp:featuredmedia"]?.[0]?.source_url) {
    return post._embedded["wp:featuredmedia"][0].source_url;
  }

  // 4. Fallback placeholder
  return "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop";
}
```

### Bước 4: Debug và troubleshooting

**Sử dụng debug tools đã được cung cấp:**

```javascript
// Trong browser console
debugWordPress();

// Hoặc test cụ thể
testBmmcAPI();

// Test với authentication
testWPAuth({
  username: "your_username",
  password: "your_app_password",
});
```

## 🔍 Các trường hợp thường gặp

### ✅ Trường hợp 1: API công khai

- Posts accessible mà không cần authentication
- Images có thể lấy từ `_embedded` data
- **Giải pháp**: Dùng `_embed=1` parameter

### 🔐 Trường hợp 2: Cần authentication

- Posts cần đăng nhập mới xem được
- Media endpoints bị bảo vệ
- **Giải pháp**: Dùng Application Password với Basic Auth

### ❌ Trường hợp 3: CORS issues

- Browser block cross-origin requests
- **Giải pháp**: Cài plugin Enable CORS trong WordPress

## 🛠️ Troubleshooting checklist

### Khi ảnh không hiển thị:

1. **Kiểm tra API response:**

```javascript
// Xem raw data có đúng không
fetch("https://bmmc.vn/wp-json/wp/v2/posts/123?_embed=1")
  .then((r) => r.json())
  .then((data) => console.log(data._embedded));
```

2. **Kiểm tra image URLs:**

```javascript
// Test từng URL có load được không
const testImage = (url) => {
  const img = new Image();
  img.onload = () => console.log("✅ Image loads:", url);
  img.onerror = () => console.log("❌ Image failed:", url);
  img.src = url;
};

testImage("your_image_url_here");
```

3. **Kiểm tra authentication:**

```javascript
// Test endpoint cần auth
fetch("https://bmmc.vn/wp-json/wp/v2/media", {
  headers: {
    Authorization: "Basic " + btoa("username:password"),
  },
}).then((r) => console.log("Media access:", r.status));
```

## 🎯 Code đã được update

Tôi đã cập nhật code của bạn với:

1. **Improved image getting logic** - ưu tiên medium size images
2. **Better error handling** - rõ ràng hơn khi debug
3. **Enhanced authentication** - support nhiều loại auth
4. **Debug utilities** - dễ dàng test từ browser console

## 📝 Next Steps

1. **Test API trực tiếp** với browser
2. **Tạo Application Password** nếu cần authentication
3. **Run debug tools** để xem vấn đề cụ thể
4. **Update credentials** trong .env.local nếu cần

Hãy chạy `debugWordPress()` trong browser console để xem vấn đề cụ thể!
