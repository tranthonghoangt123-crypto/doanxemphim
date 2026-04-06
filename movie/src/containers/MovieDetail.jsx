import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from './AuthContext';

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token, user } = useContext(AuthContext);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Gọi API chi tiết 1 bộ phim
    fetch(`http://localhost:5000/api/movies/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Không thể tải chi tiết phim');
        return res.json();
      })
      .then(data => {
        setMovie(data);
        setLoading(false);
        
        // Nếu user đã đăng nhập, lưu lại lịch sử
        if (token && data._id) {
          fetch('http://localhost:5000/api/users/history', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ movieId: data._id })
          }).catch(err => console.error('Lỗi khi lưu lịch sử:', err));
        }
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch(`http://localhost:5000/api/movies/${movie._id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: commentText })
      });
      if (res.ok) {
        const updatedMovie = await res.json();
        setMovie(updatedMovie);
        setCommentText(''); // Xóa text form sau khi gửi
      } else {
        alert('Lỗi khi đăng bình luận');
      }
    } catch (err) {
      alert('Lỗi kết nối server');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa bình luận này?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/movies/${movie._id}/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const updatedMovie = await res.json();
        setMovie(updatedMovie);
      } else {
        const data = await res.json();
        alert(data.message || 'Lỗi khi xóa bình luận');
      }
    } catch (err) {
      alert('Lỗi kết nối server');
    }
  };

  if (loading) return <div className="loading">Đang tải thông tin phim...</div>;
  if (error) return <div className="error">Lỗi: {error}</div>;
  if (!movie) return <div className="error">Không tìm thấy phim</div>;

  return (
    <div className="movie-detail">
      <Link to="/" className="back-button">← Quay lại Trang chủ</Link>
      
      <div className="detail-content" style={{ marginTop: '20px' }}>
        <div className="video-container" style={{ borderRadius: '8px', overflow: 'hidden', marginBottom: '30px' }}>
          <iframe 
            width="100%" 
            height="550" 
            src={movie.videoUrl} 
            title={`${movie.title} Trailer`} 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen>
          </iframe>
        </div>

        <div className="movie-info-large">
          <h2 style={{ fontSize: '2.2rem', marginBottom: '15px' }}>{movie.title} ({movie.year})</h2>
          <div style={{ display: 'flex', gap: '20px', color: '#ccc', marginBottom: '20px' }}>
            <span><strong>Nhà phân phối:</strong> {movie.distributor}</span>
            <span><strong>Doanh thu:</strong> {movie.amount}</span>
            <span><strong>Xếp hạng:</strong> #{movie.ranking}</span>
          </div>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#ddd' }}>{movie.description}</p>
        </div>
      </div>

      {/* --- KHU VỰC BÌNH LUẬN --- */}
      <div className="comments-section" style={{ marginTop: '40px', borderTop: '1px solid #333', paddingTop: '20px' }}>
        <h3>Bình luận ({movie.comments?.length || 0})</h3>

        {user ? (
          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <textarea value={commentText} onChange={(e) => setCommentText(e.target.value)} placeholder="Viết bình luận của bạn..." required></textarea>
            <button type="submit" disabled={submitting}>
              {submitting ? 'Đang gửi...' : 'Gửi bình luận'}
            </button>
          </form>
        ) : (
          <p style={{ color: '#aaa', marginBottom: '20px' }}>Vui lòng <Link to="/login" style={{ color: '#e50914' }}>đăng nhập</Link> để bình luận.</p>
        )}

        <div className="comments-list">
          {/* Đảo ngược mảng để bình luận mới nhất lên đầu */}
          {(movie.comments || []).slice().reverse().map((c) => (
            <div key={c._id} className="comment-item">
              <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${c.username}`} alt="avatar" className="comment-avatar" />
              <div className="comment-content" style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{c.username}</strong>
                    <span className="comment-time">{new Date(c.createdAt).toLocaleString('vi-VN')}</span>
                  </div>
                  {/* Chỉ hiển thị nút Xóa nếu là Admin hoặc là người đã đăng bình luận */}
                  {user && (user.isAdmin || user.username === c.username) && (
                    <button onClick={() => handleDeleteComment(c._id)} className="btn-delete-comment">Xóa</button>
                  )}
                </div>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;