// File: server/index.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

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
    // Thêm 2 dòng này để lấy được video và mô tả từ MongoDB
    videoUrl: String, 
    description: String 
});
// -------------------------------------

const Movie = mongoose.model('Movie', movieSchema);

// API lấy danh sách
app.get('/api/movies', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// API lấy chi tiết 1 phim
app.get('/api/movies/:id', async (req, res) => {
    try {
        // Ưu tiên tìm theo _id của MongoDB (frontend dùng)
        let movie = await Movie.findById(req.params.id);
        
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

app.listen(5000, () => {
    console.log('Server đang chạy tại http://localhost:5000');
});