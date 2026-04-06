// File: server/index.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = "netflix_fake_secret_key_123";

mongoose.connect('mongodb://localhost:27017/movie_db')
    .then(() => console.log('Đã kết nối MongoDB'))
    .catch(err => console.error('Lỗi kết nối:', err));

// --- QUAN TRỌNG: SỬA LẠI ĐOẠN NÀY ---
const movieSchema = new mongoose.Schema({
    id: Number,
    ranking: Number,
    title: String,
    year: Number,
    distributor: String,
    amount: String,
    img: {
        src: String,
        alt: String
    },
    videoUrl: String, 
    description: String,
    genres: { type: [String], default: [] },
    rating: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    type: { type: String, default: 'single' }, // 'single' (Phim lẻ), 'series' (Phim bộ)
    country: { type: String, default: 'Mỹ' }, // Quốc gia
    isTheatrical: { type: Boolean, default: false }, // Phim chiếu rạp
    comments: [{
        username: String,
        text: String,
        createdAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

const bannerSchema = new mongoose.Schema({
    title: String,
    description: String,
    imgSrc: String,
    linkUrl: String
});

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false },
    history: [{
        movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
        viewedAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});

const Movie = mongoose.model('Movie', movieSchema);
const User = mongoose.model('User', userSchema);
const Banner = mongoose.model('Banner', bannerSchema);
const Contact = mongoose.model('Contact', contactSchema);

// Đồng bộ lại index với Schema hiện tại. Mongoose sẽ tự động quét và xóa 
// cái chốt chặn (index) email_1 cũ đi một cách triệt để.
User.syncIndexes()
    .then(() => console.log('Đã dọn dẹp index thừa trong MongoDB thành công!'))
    .catch(err => console.error('Lỗi dọn dẹp index:', err));

// --- API AUTHENTICATION (ĐĂNG NHẬP / ĐĂNG KÝ) ---
app.post('/api/auth/register', async (req, res) => {
    try {
        // 1. Kiểm tra xem tên đăng nhập đã tồn tại chưa
        const existingUser = await User.findOne({ username: req.body.username });
        if (existingUser) {
            return res.status(400).json({ message: "Tên đăng nhập này đã có người sử dụng. Vui lòng chọn tên khác!" });
        }

        // 2. Nếu chưa tồn tại, tiến hành mã hóa mật khẩu và tạo tài khoản
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const newUser = new User({ username: req.body.username, password: hashedPassword, isAdmin: req.body.isAdmin });
        await newUser.save();
        res.status(201).json({ message: "Đăng ký thành công!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const user = await User.findOne({ username: req.body.username });
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng" });
        
        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Sai mật khẩu" });
        
        const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ user: { username: user.username, isAdmin: user.isAdmin }, token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Middleware kiểm tra đăng nhập (Dành cho chức năng bình luận/lịch sử)
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "Chưa xác thực (Missing Token)" });
    jwt.verify(token.split(" ")[1], JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Token không hợp lệ" });
        req.user = user;
        next();
    });
};

// Middleware kiểm tra quyền Admin
const verifyAdmin = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ message: "Chưa xác thực (Missing Token)" });
    jwt.verify(token.split(" ")[1], JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Token không hợp lệ" });
        if (!user.isAdmin) return res.status(403).json({ message: "Bạn không có quyền Admin" });
        req.user = user;
        next();
    });
};

// --- API BANNER QUẢNG CÁO ---
app.get('/api/banner', async (req, res) => {
    try {
        const banner = await Banner.findOne();
        res.json(banner || {});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.put('/api/banner', verifyAdmin, async (req, res) => {
    try {
        let banner = await Banner.findOne();
        if (!banner) banner = new Banner(req.body);
        else Object.assign(banner, req.body);
        
        await banner.save();
        res.json(banner);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- API LIÊN HỆ ---
app.post('/api/contact', async (req, res) => {
    try {
        const newContact = new Contact(req.body);
        await newContact.save();
        res.status(201).json({ message: "Đã gửi liên hệ thành công!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// --- API MOVIES (TÌM KIẾM, LỌC, SẮP XẾP) ---
app.get('/api/movies', async (req, res) => {
    try {
        const { search, genre, sort, page = 1, limit = 4, type, country, isTheatrical, year } = req.query;
        let query = {};
        
        // Tìm kiếm theo tên
        if (search) query.title = { $regex: search, $options: 'i' };
        // Lọc theo thể loại
        if (genre && genre !== 'All') query.genres = { $in: [genre] };
        
        // Lọc theo các mục trên Header
        if (type) query.type = type;
        if (country) query.country = country;
        if (isTheatrical === 'true') query.isTheatrical = true;
        if (year) query.year = Number(year);
        
        // Sắp xếp
        let sortConfig = { createdAt: -1, _id: 1 }; // Thêm _id để kết quả phân trang luôn ổn định tuyệt đối
        if (sort === 'year_desc') sortConfig = { year: -1, _id: 1 };
        if (sort === 'year_asc') sortConfig = { year: 1, _id: 1 };
        if (sort === 'rating_desc') sortConfig = { rating: -1, _id: 1 };

        // Tính toán phân trang
        const skip = (Number(page) - 1) * Number(limit);
        const totalMovies = await Movie.countDocuments(query);
        const totalPages = Math.ceil(totalMovies / Number(limit));

        const movies = await Movie.find(query).sort(sortConfig).skip(skip).limit(Number(limit));
        res.json({ movies, totalPages, currentPage: Number(page) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API lấy chi tiết 1 phim
app.get('/api/movies/:id', async (req, res) => {
    try {
        // Ưu tiên tìm theo _id của MongoDB (frontend dùng)
        let movie = null;
        if (mongoose.Types.ObjectId.isValid(req.params.id)) {
            movie = await Movie.findById(req.params.id);
        }
        
        // Nếu không thấy, tìm theo id bạn tự đặt (1,2,3...)
        if (!movie) {
            movie = await Movie.findOne({ id: parseInt(req.params.id) });
        }
        
        // Nếu vẫn không tìm thấy, trả về lỗi 404
        if (!movie) {
            return res.status(404).json({ message: "Không tìm thấy phim" });
        }
        
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Đăng bình luận
app.post('/api/movies/:id/comments', verifyToken, async (req, res) => {
    try {
        // Tìm user để lấy username
        const user = await User.findById(req.user.id);
        const movie = await Movie.findById(req.params.id);
        
        if (!movie || !user) return res.status(404).json({ message: "Không tìm thấy dữ liệu" });

        const newComment = {
            username: user.username,
            text: req.body.text
        };

        movie.comments.push(newComment);
        await movie.save();
        res.status(201).json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Xóa bình luận
app.delete('/api/movies/:movieId/comments/:commentId', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const movie = await Movie.findById(req.params.movieId);
        
        if (!movie || !user) return res.status(404).json({ message: "Không tìm thấy dữ liệu" });

        const comment = movie.comments.id(req.params.commentId);
        if (!comment) return res.status(404).json({ message: "Không tìm thấy bình luận" });

        // Kiểm tra quyền: Admin hoặc chủ nhân bình luận mới được xóa
        if (!user.isAdmin && comment.username !== user.username) {
            return res.status(403).json({ message: "Bạn không có quyền xóa bình luận này" });
        }

        movie.comments.pull(req.params.commentId);
        await movie.save();
        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Thêm phim (Chỉ Admin)
app.post('/api/movies', verifyAdmin, async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        const savedMovie = await newMovie.save();
        res.status(201).json(savedMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Sửa phim (Chỉ Admin)
app.put('/api/movies/:id', verifyAdmin, async (req, res) => {
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedMovie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API Xóa phim (Chỉ Admin)
app.delete('/api/movies/:id', verifyAdmin, async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);
        res.json({ message: "Đã xóa phim thành công" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(5000, () => {
    console.log('Server đang chạy tại http://localhost:5000');
});