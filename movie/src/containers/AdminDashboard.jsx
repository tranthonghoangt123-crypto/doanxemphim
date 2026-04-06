import React, { useState, useEffect, useContext, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from './AuthContext';

function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  
  // State quản lý form modal Thêm/Sửa
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const initialForm = {
    title: '', year: '', ranking: '', distributor: '', amount: '',
    imgSrc: '', imgAlt: '', videoUrl: '', description: '',
    genres: '', rating: '', type: 'single', country: 'Mỹ', isTheatrical: false
  };
  const [formData, setFormData] = useState(initialForm);

  // State quản lý Banner
  const [bannerForm, setBannerForm] = useState({ title: '', description: '', imgSrc: '', linkUrl: '' });

  const navigate = useNavigate();
  
  // Lấy token và hàm logout từ Context
  const { user, token, logout } = useContext(AuthContext);

  const fetchMovies = useCallback(async () => {
    try {
      const res = await fetch('http://localhost:5000/api/movies?limit=100'); // Lấy nhiều dòng cho bảng quản trị
      const data = await res.json();
      setMovies(data.movies);
    } catch (error) {
      console.error('Lỗi khi tải dữ liệu', error);
    }
  }, []);

  const fetchBanner = useCallback(async () => {
    try {
      const res = await fetch('http://localhost:5000/api/banner');
      const data = await res.json();
      if (data._id) {
        setBannerForm({ title: data.title || '', description: data.description || '', imgSrc: data.imgSrc || '', linkUrl: data.linkUrl || '' });
      }
    } catch (error) {
      console.error('Lỗi tải banner', error);
    }
  }, []);

  useEffect(() => {
    // Nếu không có token hoặc không phải Admin, chặn truy cập
    if (!token || !user?.isAdmin) {
      alert('Bạn không có quyền truy cập trang quản trị!');
      navigate('/');
      return;
    }
    fetchMovies();
    fetchBanner();
  }, [navigate, token, user, fetchMovies, fetchBanner]);

  // --- XỬ LÝ FORM THÊM / SỬA ---
  const openAddModal = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowModal(true);
  };

  const openEditModal = (movie) => {
    setFormData({
      title: movie.title, year: movie.year || '', ranking: movie.ranking || '',
      distributor: movie.distributor || '', amount: movie.amount || '',
      imgSrc: movie.img?.src || '', imgAlt: movie.img?.alt || '',
      videoUrl: movie.videoUrl || '', description: movie.description || '',
      genres: movie.genres ? movie.genres.join(', ') : '', rating: movie.rating || '',
      type: movie.type || 'single', country: movie.country || 'Mỹ', 
      isTheatrical: movie.isTheatrical || false
    });
    setEditingId(movie._id);
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editingId ? 'PUT' : 'POST';
    const url = editingId ? `http://localhost:5000/api/movies/${editingId}` : 'http://localhost:5000/api/movies';
    
    // Tiền xử lý dữ liệu trước khi gửi lên (Chuyển chuỗi thể loại thành mảng, ghép object img)
    const payload = {
      ...formData,
      img: { src: formData.imgSrc, alt: formData.imgAlt || formData.title },
      genres: formData.genres.split(',').map(g => g.trim()).filter(g => g)
    };

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        alert(editingId ? 'Cập nhật thành công!' : 'Thêm phim thành công!');
        setShowModal(false);
        await fetchMovies(); // Reload lại bảng
      } else {
        const data = await res.json();
        alert(data.message || 'Lỗi khi lưu dữ liệu');
      }
    } catch (error) {
      console.error(error);
      alert('Lỗi kết nối server');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa bộ phim này?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/movies/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}` // Gửi token lên backend để xác thực
        }
      });
      
      if (res.ok) {
        // Cập nhật lại UI sau khi xóa
        setMovies(movies.filter(movie => movie._id !== id));
        alert('Xóa thành công!');
      } else {
        const data = await res.json();
        alert(data.message || 'Lỗi khi xóa');
      }
    } catch (error) {
      console.error(error);
      alert('Lỗi kết nối server');
    }
  };

  const handleBannerSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/banner', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(bannerForm)
      });
      if (res.ok) {
        alert('Cập nhật Banner quảng cáo thành công!');
      }
    } catch (error) {
      alert('Lỗi cập nhật Banner');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>Bảng Điều Khiển Quản Trị Phim</h2>
        <div>
          <button onClick={openAddModal} className="btn-add">➕ Thêm Phim</button>
          <button onClick={handleLogout} className="logout-btn">Đăng xuất</button>
        </div>
      </div>

      {/* --- FORM QUẢN LÝ BANNER --- */}
      <div style={{ background: '#222', padding: '20px', borderRadius: '8px', margin: '15px 0 30px' }}>
        <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#e50914' }}>🖼️ Tùy Chỉnh Poster Quảng Cáo (Trang Chủ)</h3>
        <form className="admin-form" onSubmit={handleBannerSubmit}>
          <div className="form-row">
            <input name="title" placeholder="Tiêu đề Banner" value={bannerForm.title} onChange={(e) => setBannerForm({...bannerForm, title: e.target.value})} required />
            <input name="linkUrl" placeholder="Đường dẫn khi click (URL quảng cáo hoặc link phim)" value={bannerForm.linkUrl} onChange={(e) => setBannerForm({...bannerForm, linkUrl: e.target.value})} />
          </div>
          <input name="imgSrc" placeholder="URL Hình ảnh (Khuyên dùng ảnh nền ngang tỷ lệ 16:9)" value={bannerForm.imgSrc} onChange={(e) => setBannerForm({...bannerForm, imgSrc: e.target.value})} required />
          <textarea name="description" rows="3" placeholder="Mô tả nội dung quảng cáo..." value={bannerForm.description} onChange={(e) => setBannerForm({...bannerForm, description: e.target.value})}></textarea>
          <button type="submit" className="btn-save" style={{ alignSelf: 'flex-end', marginTop: '10px' }}>Lưu Banner</button>
        </form>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Hình ảnh</th>
            <th>Tên Phim</th>
            <th>Năm</th>
            <th>Đánh giá</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {movies.map(movie => (
            <tr key={movie._id}>
              <td><img src={movie.img?.src} alt={movie.title} className="table-img" /></td>
              <td><Link to={`/movie/${movie._id}`}>{movie.title}</Link></td>
              <td>{movie.year}</td>
              <td>{movie.rating}</td>
              <td>
                <button onClick={() => openEditModal(movie)} className="edit-btn">Sửa</button>
                <button onClick={() => handleDelete(movie._id)} className="delete-btn">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- MODAL FORM --- */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{editingId ? 'Sửa Thông Tin Phim' : 'Thêm Phim Mới'}</h3>
            <form className="admin-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <input name="title" placeholder="Tên phim" value={formData.title} onChange={handleInputChange} required />
                <input name="year" type="number" placeholder="Năm SX" value={formData.year} onChange={handleInputChange} />
              </div>
              <div className="form-row">
                <input name="ranking" type="number" placeholder="Xếp hạng (VD: 1)" value={formData.ranking} onChange={handleInputChange} />
                <input name="rating" type="number" step="0.1" placeholder="Đánh giá (VD: 8.5)" value={formData.rating} onChange={handleInputChange} />
              </div>
              <div className="form-row">
                <input name="distributor" placeholder="Nhà phân phối" value={formData.distributor} onChange={handleInputChange} />
                <input name="amount" placeholder="Doanh thu (VD: $2,000,000)" value={formData.amount} onChange={handleInputChange} />
              </div>
              
              <div className="form-row" style={{ alignItems: 'center' }}>
                <select name="type" value={formData.type} onChange={handleInputChange} style={{ flex: 1, padding: '12px', background: '#333', color: 'white', border: '1px solid #444', borderRadius: '4px' }}>
                  <option value="single">Phim Lẻ</option>
                  <option value="series">Phim Bộ</option>
                </select>
                <input name="country" placeholder="Quốc Gia (VD: Mỹ, Hàn Quốc)" value={formData.country} onChange={handleInputChange} />
                <label style={{ display: 'flex', alignItems: 'center', color: 'white', flex: 1, cursor: 'pointer' }}>
                  <input type="checkbox" name="isTheatrical" checked={formData.isTheatrical} onChange={handleInputChange} style={{ width: 'auto', marginRight: '10px' }} />
                  Phim chiếu rạp
                </label>
              </div>
              
              <input name="imgSrc" placeholder="URL Hình ảnh (Poster)" value={formData.imgSrc} onChange={handleInputChange} required />
              <input name="videoUrl" placeholder="URL Video Trailer (Dạng Embed)" value={formData.videoUrl} onChange={handleInputChange} required />
              <input name="genres" placeholder="Thể loại (Cách nhau bằng dấu phẩy. VD: Action, Drama)" value={formData.genres} onChange={handleInputChange} />
              
              <textarea name="description" rows="4" placeholder="Mô tả tóm tắt nội dung phim..." value={formData.description} onChange={handleInputChange}></textarea>
              
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Hủy</button>
                <button type="submit" className="btn-save">Lưu Lại</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;