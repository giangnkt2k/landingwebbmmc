# WordPress API Authentication Guide

## 🔑 Cách thêm Authentication cho WordPress API

### 1. **Tạo Application Password (Khuyên dùng)**

**Bước 1:** Đăng nhập WordPress Admin của bmmc.vn

**Bước 2:** Vào `Users > Profile` hoặc `Users > All Users > [Your User]`

**Bước 3:** Tìm section **Application Passwords** (cuối trang)

**Bước 4:** Nhập tên ứng dụng (ví dụ: "BM Agency Website")

**Bước 5:** Click "Add New Application Password"

**Bước 6:** WordPress sẽ generate password dạng: `xxxx xxxx xxxx xxxx xxxx xxxx`

**Bước 7:** Cập nhật file `.env.local`:

```bash
WORDPRESS_API_USERNAME=your_wordpress_username
WORDPRESS_API_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx
```

### 2. **Sử dụng JWT Token (Alternative)**

**Bước 1:** Cài plugin JWT Authentication for WP-API

**Bước 2:** Cấu hình JWT trong `wp-config.php`:

```php
define('JWT_AUTH_SECRET_KEY', 'your-secret-key');
define('JWT_AUTH_CORS_ENABLE', true);
```

**Bước 3:** Get JWT token từ `/wp-json/jwt-auth/v1/token`

**Bước 4:** Cập nhật `.env.local`:

```bash
WORDPRESS_API_KEY=your_jwt_token_here
```

### 3. **Sử dụng Custom API Key (Nếu có)**

Nếu website có custom API key system:

```bash
WORDPRESS_API_KEY=your_custom_api_key
```

## 🧪 Testing Authentication

### Browser Console Commands:

```javascript
// Test với Application Password
testAuth({
  username: "your_username",
  password: "xxxx xxxx xxxx xxxx xxxx xxxx",
});

// Test với API Key
testAuth({
  apiKey: "your_jwt_token",
});

// Debug với authentication
debugWP({
  username: "your_username",
  password: "your_app_password",
});
```

### Expect Results:

✅ **Authenticated Successfully:**

```
📊 Authentication Results:
   ✅ Posts Access: YES
   ✅ Media Access: YES
   🔓 Authenticated: YES
   📝 Message: Full access: OK
```

❌ **Authentication Required:**

```
📊 Authentication Results:
   ✅ Posts Access: YES
   ✅ Media Access: NO
   🔓 Authenticated: NO
   📝 Message: Media access requires authentication
```

## 🛠 WordPress Permissions

### Minimum Required User Role:

- **Editor** hoặc **Administrator** để access media files
- **Author** có thể access posts nhưng limited media access
- **Subscriber** không có API access

### Required Capabilities:

- `read` - Để read posts
- `upload_files` - Để access media library
- `edit_posts` - Để read post metadata

## 🔧 Troubleshooting

### Common Issues:

**1. "Authentication required"**

- Kiểm tra username/password chính xác
- Verify user có quyền access WordPress admin
- Check Application Password được enabled

**2. "Access forbidden"**

- User role không đủ quyền (cần Editor+)
- WordPress Rest API bị disabled
- Security plugin block API access

**3. "Media access denied"**

- Cần `upload_files` capability
- Check media files có public access
- Verify media endpoint không bị restrict

### Debug Steps:

1. Test basic connection: `wpInfo()`
2. Test authentication: `testAuth({ credentials })`
3. Full debug: `debugWP({ credentials })`
4. Check browser Network tab for API responses
5. Check WordPress admin for user permissions

## 📝 Environment Variables Summary

```bash
# WordPress API Base URL (Required)
NEXT_PUBLIC_WORDPRESS_API_URL=https://bmmc.vn/wp-json

# Authentication Method 1: Application Password (Recommended)
WORDPRESS_API_USERNAME=your_wordpress_username
WORDPRESS_API_PASSWORD=xxxx xxxx xxxx xxxx xxxx xxxx

# Authentication Method 2: JWT Token or Custom API Key
WORDPRESS_API_KEY=your_token_or_api_key
```

## 🎯 Next Steps

1. **Provide credentials** để tôi update `.env.local`
2. **Test authentication** với browser console
3. **Verify image loading** works with auth
4. **Deploy to production** với secure environment variables

Contact: Provided your WordPress credentials so we can test the full integration!
