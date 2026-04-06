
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
        "genres": ["Action", "Sci-Fi", "Adventure"],
        "rating": 7.9,
        "type": "single",
        "country": "Mỹ",
        "isTheatrical": true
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
        "genres": ["Drama", "Romance"],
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
        "genres": ["Action", "Sci-Fi", "Adventure"],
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
        "genres": ["Action", "Sci-Fi"],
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
        "genres": ["Action", "Sci-Fi", "Thriller"],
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
        "genres": ["Action", "Sci-Fi", "Thriller"],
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
        "genres": ["Action", "Drama", "Thriller"],
        "rating": 9.0,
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
        "genres": ["Drama", "Thriller", "Comedy"],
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
            "src": "https://upload.wikimedia.org/wikipedia/en/d/d4/Squid_Game_title_card.jpg",
            "alt": "Squid Game Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/oqxAJKy0ii4",
        "description": "Hàng trăm người chơi kẹt tiền chấp nhận lời mời kỳ lạ tham gia các trò chơi trẻ em. Bên trong là giải thưởng hấp dẫn đi kèm rủi ro chết người.",
        "genres": ["Drama", "Thriller", "Action"],
        "rating": 8.0,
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
            "src": "https://upload.wikimedia.org/wikipedia/en/6/64/Crash_Landing_on_You_main_poster.jpg",
            "alt": "Crash Landing on You Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/GVQGWgeVc4k",
        "description": "Một nữ thừa kế Nam Hàn bị tai nạn dù lượn và rơi xuống Triều Tiên, gặp gỡ một sĩ quan quân đội người quyết định che giấu và giúp cô.",
        "genres": ["Romance", "Comedy", "Drama"],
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
        "genres": ["Animation", "Adventure"],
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
        "genres": ["Animation", "Romance", "Drama"],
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
        "genres": ["Animation", "Action", "Adventure"],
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
            "src": "https://upload.wikimedia.org/wikipedia/vi/1/11/Mai_2024_poster.jpg",
            "alt": "Mai Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/PjRkUuA3Pvk",
        "description": "Một phụ nữ với quá khứ nhiều tổn thương, vô tình cuốn vào mối tình ngọt ngào nhưng đầy sóng gió với chàng nhạc công lãng tử.",
        "genres": ["Drama", "Romance"],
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
            "src": "https://upload.wikimedia.org/wikipedia/vi/a/a7/L%E1%BA%ADt_M%E1%BA%B7t_6_T%E1%BA%A5m_V%C3%A9_%C4%90%E1%BB%8Bnh_M%E1%BB%87nh_poster.jpg",
            "alt": "Lat Mat 6 Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/MhD8tXo4kR4",
        "description": "Sáu người bạn thân mua chung một vé số và may mắn trúng độc đắc. Nhưng biến cố xảy ra khiến họ quay sang hãm hại lẫn nhau.",
        "genres": ["Action", "Drama", "Thriller"],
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
            "src": "https://upload.wikimedia.org/wikipedia/en/8/87/Peaky_blinders_titlecard.jpg",
            "alt": "Peaky Blinders Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/oVzVdvGIC7U",
        "description": "Lấy bối cảnh Anh Quốc năm 1919, câu chuyện về băng đảng khét tiếng Peaky Blinders và ông trùm đầy tham vọng Tommy Shelby.",
        "genres": ["Drama", "Action"],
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
        "genres": ["Adventure", "Action"],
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
        "genres": ["Sci-Fi", "Horror", "Drama"],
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
            "src": "https://upload.wikimedia.org/wikipedia/en/6/6b/The_Untamed_poster.jpeg",
            "alt": "The Untamed Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/BfXiaZrsQTM",
        "description": "Hai người bạn tâm giao có tính cách trái ngược nhau phải cùng hợp tác để giải quyết một loạt bí ẩn tăm tối xảy ra trong quá khứ.",
        "genres": ["Drama", "Action", "Adventure"],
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
            "src": "https://upload.wikimedia.org/wikipedia/en/8/81/Hidden_Love_2023_poster.jpg",
            "alt": "Hidden Love Poster"
        },
        "videoUrl": "https://www.youtube.com/embed/o0b7sZ4h0A0",
        "description": "Tình yêu thầm kín từ thuở nhỏ của một cô bé dành cho bạn thân của anh trai mình, kéo dài nhiều năm cuối cùng cũng đơm hoa kết trái.",
        "genres": ["Romance", "Comedy"],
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
