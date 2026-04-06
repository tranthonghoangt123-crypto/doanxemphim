import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/Card/Card';
import Banner from './Banner';
import { FaSearch } from 'react-icons/fa';

function List() {
  const [movies, setMovies] = useState([]);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // State cho bộ lọc và tìm kiếm
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [country, setCountry] = useState('All');
  const [year, setYear] = useState('All');
  const [sort, setSort] = useState('createdAt');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Kiểm tra xem người dùng có đang dùng bộ lọc nào không
  const hasFilters = search || genre !== 'All' || country !== 'All' || year !== 'All' || sort !== 'createdAt' || location.search;

  const clearFilters = () => {
    setSearch('');
    setGenre('All');
    setCountry('All');
    setYear('All');
    setSort('createdAt');
    setPage(1);
    navigate('/'); // Xóa sạch URL để bỏ lọc từ Header
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        
        const params = new URLSearchParams();
        
        // 1. Lấy thông tin từ thanh công cụ (Chỉ truyền lên nếu có giá trị)
        if (search) params.set('search', search);
        if (genre !== 'All') params.set('genre', genre);
        if (country !== 'All') params.set('country', country);
        if (year !== 'All') params.set('year', year);
        params.set('sort', sort);
        params.set('page', page);
        params.set('limit', 24); // Tăng lên 24 để hiển thị toàn bộ phim trên 1 trang
        
        // 2. Đọc thêm các tham số đặc biệt từ Header (Quốc gia, Năm, Loại phim...)
        const headerParams = new URLSearchParams(location.search);
        headerParams.forEach((value, key) => {
          // Không ghi đè những thuộc tính mà thanh công cụ ở dưới đã quản lý
          if (key !== 'search' && key !== 'genre' && key !== 'country' && key !== 'year' && key !== 'sort' && key !== 'page') {
            params.set(key, value);
          }
        });
        
        const res = await fetch(`http://localhost:5000/api/movies?${params.toString()}`);
        if (!res.ok) throw new Error('Không thể tải danh sách phim');
        const data = await res.json();
        setMovies(data.movies);
        setTotalPages(data.totalPages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Debounce tìm kiếm (chờ 0.5s sau khi gõ xong mới gọi API)
    const timer = setTimeout(() => fetchMovies(), 500);
    return () => clearTimeout(timer);
  }, [search, genre, country, year, sort, page, location.search]);

  // Fetch thông tin Banner quảng cáo
  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/banner');
        if (!res.ok) throw new Error('Chưa có API Banner');
        const data = await res.json();
        
        if (data && data._id) {
          setBanner(data);
        } else {
          throw new Error('Chưa có dữ liệu Banner trong Database');
        }
      } catch (err) {
        console.error("Hiển thị Banner dự phòng do:", err.message);
        // Dữ liệu dự phòng siêu an toàn: Dù lỗi server trang web vẫn đẹp!
        setBanner({
          title: "Khám Phá Vũ Trụ Điện Ảnh",
          description: "Thưởng thức hàng ngàn bộ phim bom tấn và chương trình truyền hình độc quyền chỉ có trên dự án Netflix của chúng tôi.",
          imgSrc: "https://assets.nflxext.com/ffe/siteui/vlv3/a73c4363-1dcd-4719-b3b1-3725418fd91d/fe1147dd-78be-44aa-a0e5-2d2994305a13/VN-vi-20231016-popsignuptwoweeks-perspective_alpha_website_large.jpg",
          linkUrl: "/"
        });
      }
    };
    fetchBanner();
  }, []);

  // Đồng bộ Thể Loại từ Header xuống thanh công cụ
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setGenre(params.get('genre') || 'All');
    setCountry(params.get('country') || 'All');
    setYear(params.get('year') || 'All');
  }, [location.search]);

  // Reset về trang 1 mỗi khi thay đổi bộ lọc hoặc tìm kiếm
  useEffect(() => {
    setPage(1);
  }, [search, genre, country, year, sort, location.search]);

  return (
    <>
      {/* Banner Quảng Cáo: Đã gỡ bỏ !loading để Banner luôn đứng im, không bị giật chớp khi gõ tìm kiếm phim */}
      {banner && <Banner banner={banner} />}
      
      <div className="filters-bar">
        <div className="search-wrapper">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Tìm kiếm tên phim..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="All">Tất cả thể loại</option>
          <option value="Action">Hành động</option>
          <option value="Adventure">Phiêu lưu</option>
          <option value="Comedy">Hài hước</option>
          <option value="Drama">Tâm lý</option>
          <option value="Sci-Fi">Viễn tưởng</option>
          <option value="Horror">Kinh dị</option>
          <option value="Romance">Lãng mạn</option>
          <option value="Thriller">Giật gân</option>
          <option value="Animation">Hoạt hình</option>
        </select>
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="All">Tất cả Quốc gia</option>
          <option value="Mỹ">Mỹ</option>
          <option value="Hàn Quốc">Hàn Quốc</option>
          <option value="Nhật Bản">Nhật Bản</option>
          <option value="Trung Quốc">Trung Quốc</option>
          <option value="Anh">Anh</option>
          <option value="Việt Nam">Việt Nam</option>
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="All">Tất cả Năm</option>
          <option value="2024">2024</option>
          <option value="2023">2023</option>
          <option value="2018">2018</option>
          <option value="2015">2015</option>
          <option value="2009">2009</option>
          <option value="1997">1997</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="createdAt">Mới nhất</option>
          <option value="year_desc">Năm: Giảm dần</option>
          <option value="year_asc">Năm: Tăng dần</option>
          <option value="rating_desc">Đánh giá cao nhất</option>
        </select>
      {hasFilters && (
        <button onClick={clearFilters} className="btn-clear-filters">✖ Xóa bộ lọc</button>
      )}
      </div>

      {error ? (
        <div className="error">Lỗi: {error}</div>
      ) : loading ? (
        <div className="movie-list">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="movie-card skeleton-card">
              <div className="skeleton-img"></div>
              <div className="skeleton-info">
                <div className="skeleton-text skeleton-title"></div>
                <div className="skeleton-text" style={{ width: '50%' }}></div>
              </div>
            </div>
          ))}
        </div>
      ) : movies.length > 0 ? (
        <div className="movie-list">
          {movies.map(movie => <Card key={movie._id} movie={movie} />)}
        </div>
      ) : (
        <div className="no-results">
          <h2>Không tìm thấy bộ phim nào phù hợp 😕</h2>
          <p>Thử điều chỉnh lại từ khóa tìm kiếm hoặc các tiêu chí lọc nhé.</p>
          <button onClick={clearFilters} className="btn-clear-filters" style={{marginTop: '10px'}}>Xóa tất cả bộ lọc</button>
        </div>
      )}

      {/* Thanh Phân Trang */}
      {!loading && totalPages > 1 && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Trang trước</button>
          <span className="page-info">Trang {page} / {totalPages}</span>
          <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Trang sau →</button>
        </div>
      )}
    </>
  );
}

export default List;