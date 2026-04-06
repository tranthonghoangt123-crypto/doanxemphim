# 🎬 Hướng Dẫn Chạy Netflix Fake - Hoàn Chỉnh

## ✅ Danh Sách Kiểm Tra

- [x] **Backend API** - Express + MongoDB (port 5000)
- [x] **Frontend** - React + Vite (port 5173)  
- [x] **Database** - MongoDB seed data (5 bộ phim)
- [x] **Video Player** - Hỗ trợ YouTube embed
- [x] **Routing** - React Router (danh sách → chi tiết)

---

## 🚀 Bước 1: Chuẩn Bị Môi Trường

### 1.1 Kiểm Tra Node.js
```bash
node --version
npm --version
```
✅ **Yêu cầu:** Node.js v16+ và npm v8+

### 1.2 Kiểm Tra MongoDB
Mở **PowerShell/CMD**, khởi động MongoDB:
```bash
mongod
```
✅ **Hoặc** sử dụng MongoDB Atlas (Cloud)

---

## 📦 Bước 2: Cài Đặt Dependencies

### 2.1 Frontend
```bash
# Từ thư mục gốc
npm install
```

### 2.2 Backend
```bash
cd server
npm install
```

---

## 🌱 Bước 3: Nạp Dữ Liệu vào MongoDB

```bash
# Từ thư mục server/
npm run seed
```

✅ **Output mong đợi:**
```
✓ Đã kết nối MongoDB
✓ Đã xóa dữ liệu cũ
✓ Đã thêm 5 bộ phim vào MongoDB
  1. Avatar - ID: 65a1b2c3...
  2. Titanic - ID: 65a1b2c4...
  3. Star Wars: The Force Awakens - ID: 65a1b2c5...
  4. Avengers: Infinity War - ID: 65a1b2c6...
  5. Jurassic World - ID: 65a1b2c7...
✓ Đã ngắt kết nối MongoDB
```

❌ **Nếu lỗi:**
```
✗ Lỗi kết nối: ...
```
→ Kiểm tra MongoDB có đang chạy không

---

## ⚙️ Bước 4: Chạy Backend (Terminal 1)

```bash
cd server
npm start
```

✅ **Output:**
```
✓ Đã kết nối MongoDB
Server đang chạy tại http://localhost:5000
```

---

## 🎨 Bước 5: Chạy Frontend (Terminal 2)

```bash
# Từ thư mục gốc
npm run dev
```

✅ **Output:**
```
Local:   http://localhost:5173/
```

---

## 🔗 Bước 6: Mở Trình Duyệt

1. Vào: **http://localhost:5173**
2. Bạn sẽ thấy **danh sách 5 bộ phim** với hình ảnh
3. **Click vào** bất kỳ poster nào
4. → Xem **chi tiết phim + video trailer**
5. → Nút **"← Quay lại Trang chủ"** để quay về

---

## 🧪 API Test (curl hoặc Postman)

### Lấy danh sách phim
```bash
curl http://localhost:5000/api/movies
```

### Lấy chi tiết 1 phim
```bash
# Thay <ID> bằng MongoDB _id thực tế
curl http://localhost:5000/api/movies/<ID>
```

---

## 📁 Cấu Trúc Dự Án

```
tranhoangthong - Copy/
├── server/
│   ├── index.js          # Backend API (Express)
│   ├── seed.js           # Script nạp dữ liệu
│   ├── package.json
│   └── node_modules/
├── src/
│   ├── App.jsx           # Routing chính
│   ├── main.jsx
│   ├── App.css
│   ├── index.css
│   ├── components/
│   │   └── Card/
│   │       └── Card.jsx  # Component thẻ phim
│   └── containers/
│       ├── List.jsx      # Danh sách phim
│       └── MovieDetail.jsx # Chi tiết phim + video
├── public/
│   └── assets/
│       └── data.json
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## 🎥 Dòng Chảy Ứng Dụng

```
Frontend (React)             Backend (Express)           Database (MongoDB)
    ↓                                                           
[List.jsx]  ────GET /api/movies────→ [index.js]  ────→  [movies collection]
    ↓                                                           
[Card.jsx] (hiển thị phim)
    ↓
[Click poster] → [Link to /movie/:_id]
    ↓
[MovieDetail.jsx] ────GET /api/movies/:_id────→ [index.js] ────→ [movies collection]
    ↓
[Hiển thị video + chi tiết]
```

---

## ⚡ Các Lệnh Hữu Ích

### Frontend
```bash
npm run dev       # Chạy dev server
npm run build     # Build production
npm run preview   # Xem build production
npm run lint      # Kiểm tra linting
```

### Backend
```bash
npm start         # Chạy server
npm run seed      # Nạp dữ liệu
```

---

## 🐛 Troubleshooting

### ❌ Lỗi: "Cannot GET /api/movies"
**Nguyên nhân:** Backend chưa chạy
```bash
# Giải pháp:
cd server
npm start
```

### ❌ Lỗi: "Không tìm thấy phim"
**Nguyên nhân:** Dữ liệu MongoDB chưa được nạp
```bash
# Giải pháp:
cd server
npm run seed
```

### ❌ Lỗi: "MongoDB connection failed"
**Nguyên nhân:** MongoDB chưa khởi động
```bash
# Giải pháp:
mongod
# (Khở động MongoDB trong terminal riêng)
```

### ❌ Video không phát
**Nguyên nhân:** URL YouTube không đúng định dạng
- ✅ Đúng: `https://www.youtube.com/watch?v=VIDEO_ID`
- ✅ Đúng: `https://youtu.be/VIDEO_ID`
- ✅ Đúng: `https://www.youtube.com/embed/VIDEO_ID`

### ❌ Port 5173/5000 đã được sử dụng
```bash
# Tìm process dùng port 5000
netstat -an | findstr 5000

# Kill process (Windows)
taskkill /PID <PID> /F
```

---

## 📊 File Dữ Liệu Mẫu

Mỗi phim có các trường sau:
```json
{
  "_id": "ObjectId (MongoDB)",
  "id": 1,
  "ranking": 1,
  "title": "Avatar",
  "year": 2009,
  "distributor": "20th Century Fox",
  "amount": "$2,787,965,087",
  "img": {
    "src": "https://...",
    "alt": "Avatar Poster"
  },
  "videoUrl": "https://www.youtube.com/watch?v=nb_fFj_0rq8",
  "description": "Mô tả phim..."
}
```

---

## ✅ Checklist Hoàn Thành

- [ ] MongoDB đang chạy
- [ ] Chạy `npm run seed` thành công
- [ ] Backend chạy trên port 5000
- [ ] Frontend chạy trên port 5173
- [ ] Danh sách phim hiển thị
- [ ] Click vào phim xem được chi tiết + video
- [ ] Navigate giữa danh sách và chi tiết

---

**🎉 Chúc bạn sử dụng vui vẻ!** 🍿🎬

Nếu có vấn đề, hãy:
1. Kiểm tra console (F12 → Console tab)
2. Kiểm tra terminal backend có lỗi không
3. Đảm bảo MongoDB đang chạy
