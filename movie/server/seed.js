
const mongoose = require('mongoose');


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
    description: String
});

const Movie = mongoose.model('Movie', movieSchema);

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
        "description": "Ở thế kỷ 22, một lính thủy đánh bộ bị liệt được phái đến mặt trăng Pandora trong một nhiệm vụ độc đáo, nhưng anh trở nên giằng xé giữa việc tuân theo mệnh lệnh và bảo vệ thế giới mà anh cảm thấy là ngôi nhà của mình."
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
        "description": "Một quý tộc mười bảy tuổi phải lòng một nghệ sĩ tốt bụng nhưng nghèo khổ trên con tàu R.M.S. Titanic sang trọng và xấu số."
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
        "description": "Ba thập kỷ sau sự thất bại của Đế chế Galatic, một mối đe dọa mới trỗi dậy. Stormtrooper đào ngũ Finn và người nhặt rác Rey bị cuốn vào cuộc kháng chiến của Thiên hà."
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
        "description": "Các Avengers và đồng minh của họ phải sẵn sàng hy sinh tất cả trong nỗ lực đánh bại Thanos hùng mạnh trước khi hắn ta hủy diệt vũ trụ."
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
        "description": "Một công viên giải trí mới, được xây dựng trên địa điểm ban đầu của Công viên kỷ Jura, tạo ra một loài khủng long lai biến đổi gen, Indominus Rex, nhưng nó đã trốn thoát và gây ra sự hỗn loạn."
    }
];

async function seedDatabase() {
    try {
        // Xóa dữ liệu cũ
        await Movie.deleteMany({});
        console.log('✓ Đã xóa dữ liệu cũ');

        // Thêm dữ liệu mới
        const result = await Movie.insertMany(seedData);
        console.log(`✓ Đã thêm ${result.length} bộ phim vào MongoDB`);
        
        // Hiển thị _id để xác nhận
        result.forEach((movie, index) => {
            console.log(`  ${index + 1}. ${movie.title} - ID: ${movie._id}`);
        });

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
