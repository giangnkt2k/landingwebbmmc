# WordPress Self-Hosted API - Hướng dẫn lấy ảnh

## 1. Cấu trúc API Endpoints

### Lấy bài viết với ảnh embedded:

```
GET https://bmmc.vn/wp-json/wp/v2/posts?_embed&per_page=8&_fields=id,title,excerpt,content,date,link,featured_media,_embedded
```

### Endpoint riêng cho media:

```
GET https://bmmc.vn/wp-json/wp/v2/media/{media_id}
```

## 2. Authentication cho WordPress Self-Hosted

### Application Password (Khuyến nghị):

1. Vào WordPress Admin → Users → Your Profile
2. Scroll xuống "Application Passwords"
3. Tạo password mới cho ứng dụng
4. Dùng Basic Auth: `Authorization: Basic base64(username:app_password)`

### JWT Token (Nâng cao):

Cần cài plugin JWT Authentication để sử dụng Bearer token.

## 3. Cách lấy ảnh hiệu quả

### Thứ tự ưu tiên để lấy ảnh:

1. `_embedded['wp:featuredmedia'][0].media_details.sizes.medium.source_url`
2. `_embedded['wp:featuredmedia'][0].media_details.sizes.large.source_url`
3. `_embedded['wp:featuredmedia'][0].source_url`
4. Fetch riêng từ media endpoint
5. Extract từ post content
6. Fallback placeholder

### Response structure:

```json
{
  "id": 123,
  "title": { "rendered": "Post Title" },
  "featured_media": 456,
  "_embedded": {
    "wp:featuredmedia": [
      {
        "id": 456,
        "source_url": "https://bmmc.vn/wp-content/uploads/2024/image.jpg",
        "media_details": {
          "sizes": {
            "medium": {
              "source_url": "https://bmmc.vn/wp-content/uploads/2024/image-300x200.jpg",
              "width": 300,
              "height": 200
            },
            "large": {
              "source_url": "https://bmmc.vn/wp-content/uploads/2024/image-1024x680.jpg",
              "width": 1024,
              "height": 680
            }
          }
        }
      }
    ]
  }
}
```

## 4. Troubleshooting thường gặp

### Ảnh không load được:

- **401 Unauthorized**: Cần authentication để truy cập media
- **403 Forbidden**: User không có quyền truy cập
- **404 Not Found**: Media ID không tồn tại
- **CORS Error**: Cần cấu hình CORS plugin

### Solutions:

1. **Kiểm tra quyền truy cập**: Media có thể cần auth ngay cả khi posts không cần
2. **Dùng \_embed parameter**: Tránh phải gọi API riêng cho media
3. **Fallback strategies**: Luôn có backup plan cho ảnh
4. **Cache responses**: Tránh gọi API nhiều lần

## 5. Optimal API Call:

```javascript
const posts = await fetch(
  "https://bmmc.vn/wp-json/wp/v2/posts?" +
    new URLSearchParams({
      _embed: "1",
      per_page: "8",
      _fields: "id,title,excerpt,date,link,featured_media,_embedded",
      orderby: "date",
      order: "desc",
    }),
  {
    headers: {
      Authorization: "Basic " + btoa("username:app_password"),
      Accept: "application/json",
    },
  },
);
```
