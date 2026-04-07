
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');


mongoose.connect('mongodb://localhost:27017/movie_db')
    .then(() => console.log('✓ Đã kết nối MongoDB'))
    .catch(err => console.error('✗ Lỗi kết nối:', err));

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
    type: { type: String, default: 'single' },
    country: { type: String, default: 'Mỹ' },
    isTheatrical: { type: Boolean, default: false }
});

const bannerSchema = new mongoose.Schema({
    title: String,
    description: String,
    imgSrc: String,
    linkUrl: String
});

const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    password: { type: String, required: true },
    isAdmin: { type: Boolean, default: false }
});

const Movie = mongoose.model('Movie', movieSchema);
const User = mongoose.model('User', userSchema);
const Banner = mongoose.model('Banner', bannerSchema);

const seedData = [
    {
        "id": 1,
        "ranking": 1,
        "title": "Avatar",
        "year": 2009,
        "distributor": "20th Century Fox",
        "amount": "$2,787,965,087",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/d/d6/Avatar_%282009_film%29_poster.jpg",
            "alt": "Avatar Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/nb_fFj_0rq8",
        "description": "Ở thế kỷ 22, một lính thủy đánh bộ bị liệt được phái đến mặt trăng Pandora trong một nhiệm vụ độc đáo, nhưng anh trở nên giằng xé giữa việc tuân theo mệnh lệnh và bảo vệ thế giới mà anh cảm thấy là ngôi nhà của mình.",
        "genres": [
            "Action",
            "Sci-Fi",
            "Adventure"
        ],
        "rating": 7.9,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true,
        "views": 0
    },
    {
        "id": 2,
        "ranking": 2,
        "title": "Titanic",
        "year": 1997,
        "distributor": "20th Century Fox",
        "amount": "$2,187,463,944",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/1/18/Titanic_%281997_film%29_poster.png",
            "alt": "Titanic Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/F2RnxZnubCM",
        "description": "Một quý tộc mười bảy tuổi phải lòng một nghệ sĩ tốt bụng nhưng nghèo khổ trên con tàu R.M.S. Titanic sang trọng và xấu số.",
        "genres": [
            "Drama",
            "Romance"
        ],
        "rating": 7.9,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 3,
        "ranking": 3,
        "title": "Star Wars: The Force Awakens",
        "year": 2015,
        "distributor": "Walt Disney Studios",
        "amount": "$2,068,223,624",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/a/a2/Star_Wars_The_Force_Awakens_Theatrical_Poster.jpg",
            "alt": "Star Wars Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/8Qn_spdM5Zg",
        "description": "Ba thập kỷ sau sự thất bại của Đế chế Galatic, một mối đe dọa mới trỗi dậy. Stormtrooper đào ngũ Finn và người nhặt rác Rey bị cuốn vào cuộc kháng chiến của Thiên hà.",
        "genres": [
            "Action",
            "Sci-Fi",
            "Adventure"
        ],
        "rating": 7.8,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 4,
        "ranking": 4,
        "title": "Avengers: Infinity War",
        "year": 2018,
        "distributor": "Walt Disney Studios",
        "amount": "$2,048,359,754",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg",
            "alt": "Avengers Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/6ZfuNTqbHE8",
        "description": "Các Avengers và đồng minh của họ phải sẵn sàng hy sinh tất cả trong nỗ lực đánh bại Thanos hùng mạnh trước khi hắn ta hủy diệt vũ trụ.",
        "genres": [
            "Action",
            "Sci-Fi"
        ],
        "rating": 8.4,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 5,
        "ranking": 5,
        "title": "Jurassic World",
        "year": 2015,
        "distributor": "Universal Pictures",
        "amount": "$1,671,713,208",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/6/6e/Jurassic_World_poster.jpg",
            "alt": "Jurassic World Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/RFinNxS5KN4",
        "description": "Một công viên giải trí mới, được xây dựng trên địa điểm ban đầu của Công viên kỷ Jura, tạo ra một loài khủng long lai biến đổi gen, Indominus Rex, nhưng nó đã trốn thoát và gây ra sự hỗn loạn.",
        "genres": [
            "Action",
            "Sci-Fi",
            "Thriller"
        ],
        "rating": 6.9,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 6,
        "ranking": 6,
        "title": "Inception",
        "year": 2010,
        "distributor": "Warner Bros.",
        "amount": "$836,836,967",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
            "alt": "Inception Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/YoHD9XEInc0",
        "description": "Một kẻ cắp chuyên nghiệp đánh cắp thông tin bằng cách xâm nhập vào tiềm thức của mục tiêu, giờ đây anh ta được giao nhiệm vụ ngược lại: cấy ghép một ý tưởng vào tâm trí của một CEO.",
        "genres": [
            "Action",
            "Sci-Fi",
            "Thriller"
        ],
        "rating": 8.8,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 7,
        "ranking": 7,
        "title": "The Dark Knight",
        "year": 2008,
        "distributor": "Warner Bros.",
        "amount": "$1,006,234,167",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
            "alt": "The Dark Knight Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/EXeTwQWrcwY",
        "description": "Khi mối đe dọa mang tên The Joker tàn phá và gây hỗn loạn cho người dân Gotham, Người Dơi phải chấp nhận thử thách khó khăn nhất để chống lại sự bất công.",
        "genres": [
            "Action",
            "Drama",
            "Thriller"
        ],
        "rating": 9,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
    },
    {
        "id": 8,
        "ranking": 8,
        "title": "Parasite (Ký Sinh Trùng)",
        "year": 2019,
        "distributor": "CJ Entertainment",
        "amount": "$262,878,806",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
            "alt": "Parasite Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/5xH0HfJHsaY",
        "description": "Lòng tham và sự phân biệt giai cấp đe dọa mối quan hệ cộng sinh mới được hình thành giữa gia đình Park giàu có và gia đình Kim nghèo khó.",
        "genres": [
            "Drama",
            "Thriller",
            "Comedy"
        ],
        "rating": 8.5,
        "type": "single",
        "country": "Hàn Quốc",
        "isTheatrical": true
    },
    {
        "id": 9,
        "ranking": 9,
        "title": "Squid Game (Trò Chơi Con Mực)",
        "year": 2021,
        "distributor": "Netflix",
        "amount": "N/A",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Squid Game Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/oqxAJKy0ii4",
        "description": "Hàng trăm người chơi kẹt tiền chấp nhận lời mời kỳ lạ tham gia các trò chơi trẻ em. Bên trong là giải thưởng hấp dẫn đi kèm rủi ro chết người.",
        "genres": [
            "Drama",
            "Thriller",
            "Action"
        ],
        "rating": 8,
        "type": "series",
        "country": "Hàn Quốc",
        "isTheatrical": false
    },
    {
        "id": 10,
        "ranking": 10,
        "title": "Crash Landing on You",
        "year": 2019,
        "distributor": "tvN / Netflix",
        "amount": "N/A",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Crash Landing on You Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/GVQGWgeVc4k",
        "description": "Một nữ thừa kế Nam Hàn bị tai nạn dù lượn và rơi xuống Triều Tiên, gặp gỡ một sĩ quan quân đội người quyết định che giấu và giúp cô.",
        "genres": [
            "Romance",
            "Comedy",
            "Drama"
        ],
        "rating": 8.7,
        "type": "series",
        "country": "Hàn Quốc",
        "isTheatrical": false
    },
    {
        "id": 11,
        "ranking": 11,
        "title": "Spirited Away (Vùng Đất Linh Hồn)",
        "year": 2001,
        "distributor": "Toho",
        "amount": "$395,580,000",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png",
            "alt": "Spirited Away Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/ByXuk9QqQkk",
        "description": "Trong lúc chuyển nhà, một cô bé vô tình lạc vào một thế giới kỳ lạ được cai trị bởi các vị thần, phù thủy và linh hồn.",
        "genres": [
            "Animation",
            "Adventure"
        ],
        "rating": 8.6,
        "type": "single",
        "country": "Nhật Bản",
        "isTheatrical": true
    },
    {
        "id": 12,
        "ranking": 12,
        "title": "Your Name (Tên Cậu Là Gì?)",
        "year": 2016,
        "distributor": "Toho",
        "amount": "$382,238,181",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png",
            "alt": "Your Name Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/xU47nhruN-Q",
        "description": "Hai người thiếu niên xa lạ ở hai vùng quê khác nhau bắt đầu hoán đổi cơ thể với nhau một cách bí ẩn.",
        "genres": [
            "Animation",
            "Romance",
            "Drama"
        ],
        "rating": 8.4,
        "type": "single",
        "country": "Nhật Bản",
        "isTheatrical": true
    },
    {
        "id": 13,
        "ranking": 13,
        "title": "Demon Slayer",
        "year": 2019,
        "distributor": "Aniplex",
        "amount": "N/A",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/0/09/Demon_Slayer_-_Kimetsu_no_Yaiba%2C_volume_1.jpg",
            "alt": "Demon Slayer Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/VQGCKyvncq8",
        "description": "Sau khi gia đình bị quỷ tàn sát và em gái biến thành quỷ, cậu thiếu niên quyết định gia nhập Sát Quỷ Đội để tìm cách cứu lấy em gái.",
        "genres": [
            "Animation",
            "Action",
            "Adventure"
        ],
        "rating": 8.7,
        "type": "series",
        "country": "Nhật Bản",
        "isTheatrical": false
    },
    {
        "id": 14,
        "ranking": 14,
        "title": "Mai",
        "year": 2024,
        "distributor": "CJ HK",
        "amount": "$22,000,000",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Mai Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/PjRkUuA3Pvk",
        "description": "Một phụ nữ với quá khứ nhiều tổn thương, vô tình cuốn vào mối tình ngọt ngào nhưng đầy sóng gió với chàng nhạc công lãng tử.",
        "genres": [
            "Drama",
            "Romance"
        ],
        "rating": 7.5,
        "type": "single",
        "country": "Việt Nam",
        "isTheatrical": true
    },
    {
        "id": 15,
        "ranking": 15,
        "title": "Lật Mặt 6",
        "year": 2023,
        "distributor": "CJ HK",
        "amount": "$12,000,000",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Lat Mat 6 Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/MhD8tXo4kR4",
        "description": "Sáu người bạn thân mua chung một vé số và may mắn trúng độc đắc. Nhưng biến cố xảy ra khiến họ quay sang hãm hại lẫn nhau.",
        "genres": [
            "Action",
            "Drama",
            "Thriller"
        ],
        "rating": 7.2,
        "type": "single",
        "country": "Việt Nam",
        "isTheatrical": true
    },
    {
        "id": 16,
        "ranking": 16,
        "title": "Peaky Blinders",
        "year": 2013,
        "distributor": "BBC",
        "amount": "N/A",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Peaky Blinders Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/oVzVdvGIC7U",
        "description": "Lấy bối cảnh Anh Quốc năm 1919, câu chuyện về băng đảng khét tiếng Peaky Blinders và ông trùm đầy tham vọng Tommy Shelby.",
        "genres": [
            "Drama",
            "Action"
        ],
        "rating": 8.8,
        "type": "series",
        "country": "Anh",
        "isTheatrical": false
    },
    {
        "id": 17,
        "ranking": 17,
        "title": "Harry Potter 1",
        "year": 2001,
        "distributor": "Warner Bros.",
        "amount": "$1,024,466,104",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg",
            "alt": "Harry Potter Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/VyHV0BRtcO4",
        "description": "Cậu bé mồ côi Harry Potter phát hiện ra mình là một phù thủy và bắt đầu hành trình học tập tại trường phép thuật Hogwarts.",
        "genres": [
            "Adventure",
            "Action"
        ],
        "rating": 7.6,
        "type": "single",
        "country": "Anh",
        "isTheatrical": true
    },
    {
        "id": 18,
        "ranking": 18,
        "title": "Stranger Things",
        "year": 2016,
        "distributor": "Netflix",
        "amount": "N/A",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/en/7/78/Stranger_Things_season_4.jpg",
            "alt": "Stranger Things Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/b9EkMc79ZSU",
        "description": "Khi một cậu bé mất tích bí ẩn, gia đình và bạn bè của cậu phải đương đầu với những thế lực siêu nhiên đáng sợ để đưa cậu trở về.",
        "genres": [
            "Sci-Fi",
            "Horror",
            "Drama"
        ],
        "rating": 8.7,
        "type": "series",
        "country": "Mỹ",
        "isTheatrical": false
    },
    {
        "id": 19,
        "ranking": 19,
        "title": "Trần Tình Lệnh",
        "year": 2019,
        "distributor": "Tencent",
        "amount": "N/A",
        "img": {
            "src": "https://upload.wikimedia.org/wikipedia/vi/3/31/Theuntamed.jpg",
            "alt": "The Untamed Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/BfXiaZrsQTM",
        "description": "Hai người bạn tâm giao có tính cách trái ngược nhau phải cùng hợp tác để giải quyết một loạt bí ẩn tăm tối xảy ra trong quá khứ.",
        "genres": [
            "Drama",
            "Action",
            "Adventure"
        ],
        "rating": 8.5,
        "type": "series",
        "country": "Trung Quốc",
        "isTheatrical": false
    },
    {
        "id": 20,
        "ranking": 20,
        "title": "Vụng Trộm Không Thể Giấu",
        "year": 2023,
        "distributor": "Youku",
        "amount": "N/A",
        "img": {
            "src": "data:image/jpeg;base64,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",
            "alt": "Hidden Love Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/o0b7sZ4h0A0",
        "description": "Tình yêu thầm kín từ thuở nhỏ của một cô bé dành cho bạn thân của anh trai mình, kéo dài nhiều năm cuối cùng cũng đơm hoa kết trái.",
        "genres": [
            "Romance",
            "Comedy"
        ],
        "rating": 8.3,
        "type": "series",
        "country": "Trung Quốc",
        "isTheatrical": false
    }
];

async function seedDatabase() {
    try {
       
        await User.deleteMany({});
        await Movie.deleteMany({});
        await Banner.deleteMany({});
        console.log('✓ Đã xóa sạch dữ liệu cũ để tránh trùng lặp');

        // Thêm dữ liệu mới
        const result = await Movie.insertMany(seedData);
        console.log(`✓ Đã thêm ${result.length} bộ phim vào MongoDB`);
        
        // Hiển thị _id để xác nhận
        result.forEach((movie, index) => {
            console.log(`  ${index + 1}. ${movie.title} - ID: ${movie._id}`);
        });

        // Tạo Banner quảng cáo mặc định
        await Banner.create({
            title: "Khám Phá Vũ Trụ Điện Ảnh",
            description: "Thưởng thức hàng ngàn bộ phim bom tấn và chương trình truyền hình độc quyền chỉ có trên dự án Netflix của chúng tôi.",
            imgSrc: "https://assets.nflxext.com/ffe/siteui/vlv3/a73c4363-1dcd-4719-b3b1-3725418fd91d/fe1147dd-78be-44aa-a0e5-2d2994305a13/VN-vi-20231016-popsignuptwoweeks-perspective_alpha_website_large.jpg",
            linkUrl: "/"
        });
        
        // Tạo tài khoản Admin mặc định
        const hashedPw = await bcrypt.hash("admin123", 10);
        await User.create({ username: "admin", password: hashedPw, isAdmin: true });
        console.log('✓ Đã tạo tài khoản Admin (user: admin, pass: admin123)');

        mongoose.disconnect();
        console.log('✓ Đã ngắt kết nối MongoDB');
        process.exit(0);
    } catch (error) {
        console.error('✗ Lỗi seed:', error);
        mongoose.disconnect();
        process.exit(1);
    }
}

seedDatabase();
