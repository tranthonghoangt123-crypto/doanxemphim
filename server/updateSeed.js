const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// 1. Kết nối vào MongoDB
mongoose.connect('mongodb://localhost:27017/movie_db')
    .then(() => console.log('Đã kết nối MongoDB để lấy dữ liệu...'))
    .catch(err => console.error('Lỗi kết nối:', err));

// Không cần khai báo chi tiết, chỉ cần lấy dữ liệu nguyên bản
const movieSchema = new mongoose.Schema({}, { strict: false });
const Movie = mongoose.model('Movie', movieSchema);

async function exportDataToSeed() {
    try {
        // 2. Lấy toàn bộ phim, loại bỏ các trường do Mongo tự sinh để file seed sạch sẽ
        const movies = await Movie.find({}, { _id: 0, __v: 0, createdAt: 0, updatedAt: 0, comments: 0 }).lean();
        
        if (movies.length === 0) {
            console.log('Không có dữ liệu phim nào trong MongoDB để cập nhật!');
            process.exit(0);
        }

        // 3. Đọc nội dung file seed.js hiện tại
        const seedFilePath = path.join(__dirname, 'seed.js');
        let seedContent = fs.readFileSync(seedFilePath, 'utf-8');

        // 4. Biến dữ liệu phim thành chuỗi Code và dùng Regex thay thế mảng cũ
        const newSeedDataStr = `const seedData = ${JSON.stringify(movies, null, 4)};`;
        seedContent = seedContent.replace(/const seedData = \[[\s\S]*?\];/, newSeedDataStr);

        // 5. Ghi đè nội dung mới vào lại file seed.js
        fs.writeFileSync(seedFilePath, seedContent, 'utf-8');
        
        console.log(`✓ Đã cập nhật thành công ${movies.length} bộ phim từ MongoDB vào file seed.js!`);
        process.exit(0);
    } catch (error) {
        console.error('✗ Lỗi khi cập nhật file seed:', error);
        process.exit(1);
    }
}

exportDataToSeed();