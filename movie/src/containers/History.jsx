import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import Card from '../components/Card/Card';

function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchHistory = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/users/history', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error('Không thể tải lịch sử');
        const data = await res.json();
        setHistory(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [token, navigate]);

  if (loading) return <div className="loading">Đang tải lịch sử...</div>;

  return (
    <div className="history-container" style={{ padding: '30px 0', minHeight: '60vh' }}>
      <h2 style={{ marginBottom: '30px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>🕒 Lịch Sử Xem Gần Đây</h2>
      {history.length === 0 ? (
        <p>Bạn chưa xem bộ phim nào. <Link to="/" style={{ color: '#e50914' }}>Khám phá ngay!</Link></p>
      ) : (
        <div className="movie-list">
          {history.map(movie => (
            <div key={movie._id} style={{ position: 'relative' }}>
              <Card movie={movie} />
              <div style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '10px', textAlign: 'center' }}>
                Đã xem: {new Date(movie.viewedAt).toLocaleString('vi-VN')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;