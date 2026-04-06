# 🎬 Hướng Dẫn Chạy Ứng Dụng Netflix Fake

## 📋 Yêu Cầu Trước
- **Node.js** v16+ được cài đặt
- **MongoDB** đang chạy cục bộ trên `mongodb://localhost:27017`

---

## 🚀 Bước 1: Cài Đặt Dependencies

### 1.1 Frontend
```bash
# Từ thư mục gốc (d:\UDCNW\tranhoangthong - Copy)
npm install
```

### 1.2 Backend
```bash
# Di chuyển vào thư mục server
cd server
npm install
```

---

## 🗄️ Bước 2: Khởi Tạo Database (MongoDB)

Trước tiên, hãy chắc chắn **MongoDB đang chạy**. Nếu chưa, hãy khởi động MongoDB:

```bash
# Trên Windows, nếu MongoDB được cài như service
net start MongoDB

# Hoặc chạy mongod trực tiếp (nếu bạn có cài MongoDB)
mongod
```

---

## 🌱 Bước 3: Seed Dữ Liệu

Thêm 5 bộ phim mẫu vào MongoDB:

```bash
# Từ thư mục server
npm run seed
```

Output mong đợi:
```
✓ Đã kết nối MongoDB
✓ Đã xóa dữ liệu cũ
✓ Đã thêm 5 bộ phim vào MongoDB
  1. Avatar - ID: 65a1b2c3d4e5f6g7h8i9j0k1
  2. Titanic - ID: 65a1b2c3d4e5f6g7h8i9j0k2
  ...
✓ Đã ngắt kết nối MongoDB
```

---

## ⚙️ Bước 4: Chạy Backend Server

```bash
# Từ thư mục server
npm start
```

Output mong đợi:
```
✓ Đã kết nối MongoDB
Server đang chạy tại http://localhost:5000
```

---

## 5️⃣ Bước 5: Chạy Frontend (trong terminal mới)

```bash
# Từ thư mục gốc
npm run dev
```

Output mong đợi:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Kiểm Tra Hoạt Động

1. Mở browser: **http://localhost:5173**
2. Bạn sẽ thấy danh sách 5 bộ phim
3. Nhấp vào bất kỳ poster nào → Xem chi tiết phim + Video trailer

---

## 🔧 Các Lệnh Hữu Ích

### Frontend
| Lệnh | Mô Tả |
|------|-------|
| `npm run dev` | Chạy dev server với HMR |
| `npm run build` | Build cho production |
| `npm run preview` | Xem build production cục bộ |
| `npm run lint` | Kiểm tra linting |

### Backend
| Lệnh | Mô Tả |
|------|-------|
| `npm start` | Chạy server |
| `npm run seed` | Nạp dữ liệu mẫu vào MongoDB |

---

## 🐛 Troubleshooting

### ❌ Lỗi: "Cannot connect to MongoDB"
- Kiểm tra MongoDB có đang chạy không
- Mở cmd/PowerShell, gõ: `mongo` hoặc `mongosh`
  
### ❌ Lỗi: "POST http://localhost:5000 failed"
- Kiểm tra backend server có đang chạy trên port 5000 không
- Có thể thử: `netstat -an | findstr 5000` (Windows)

### ❌ Không thấy phim khi clic
- Chắc chắn đã chạy `npm run seed` ✓
- Kiểm tra MongoDB có dữ liệu: 
  ```bash
  mongosh
  > use movie_db
  > db.movies.find()
  ```

---

## 📱 API Endpoints

| Phương thức | Endpoint | Mô Tả |
|------------|----------|-------|
| GET | `/api/movies` | Lấy danh sách tất cả phim |
| GET | `/api/movies/:id` | Lấy chi tiết 1 phim (theo MongoDB _id) |

---

## 🎯 Cấu Trúc Dự Án

```
tranhoangthong - Copy/
├── server/                  # Backend Express + MongoDB
│   ├── index.js            # Server chính
│   ├── seed.js             # Script nạp dữ liệu
│   └── package.json
├── src/                     # Frontend React
│   ├── components/
│   │   └── Card/           # Component thẻ phim
│   ├── containers/
│   │   ├── List.jsx        # Danh sách phim
│   │   └── MovieDetail.jsx # Chi tiết phim + video
│   ├── App.jsx             # Routing chính
│   └── main.jsx
├── public/
│   └── assets/data.json    # Dữ liệu mẫu
└── vite.config.js
```

---

## 💡 Ghi Chú

- Frontend chạy trên **port 5173** (Vite default)
- Backend chạy trên **port 5000**
- MongoDB lắng nghe trên **port 27017**
- Bạn có thể tùy chỉnh port trong `server/index.js`

---

**Chúc bạn sử dụng vui vẻ! 🍿🎬**
