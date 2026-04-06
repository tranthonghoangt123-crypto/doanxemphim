import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import { FaHistory, FaUserShield, FaSignOutAlt, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

function Header() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  
  // Đọc các tham số từ URL hiện tại để bôi đỏ mục đang chọn
  const params = new URLSearchParams(location.search);
  const isActive = (key, value) => params.get(key) === value;
  const isHome = location.pathname === '/' && !location.search;
  const activeStyle = { color: '#e50914' };

  // Hàm thông minh: Giữ lại các bộ lọc cũ và thêm bộ lọc mới vào URL
  const buildUrl = (key, value) => {
    const newParams = new URLSearchParams(location.search);
    if (newParams.get(key) === value) {
      newParams.delete(key); // Nếu đang chọn mà click lại thì sẽ bỏ chọn (xóa khỏi URL)
    } else {
      newParams.set(key, value); // Nếu chưa chọn thì thêm vào (đè lên cái cũ cùng nhóm)
    }
    return `/?${newParams.toString()}`;
  };

  return (
    <header className="app-navbar">
      <div className="nav-container">
        <Link to="/" className="logo">NETFLIX</Link>
        <div className="nav-links">
          <Link to="/" style={isHome ? activeStyle : {}}>Trang chủ</Link>
          <Link to={buildUrl('type', 'single')} style={isActive('type', 'single') ? activeStyle : {}}>Phim Lẻ</Link>
          <Link to={buildUrl('type', 'series')} style={isActive('type', 'series') ? activeStyle : {}}>Phim Bộ</Link>
          <Link to={buildUrl('isTheatrical', 'true')} style={isActive('isTheatrical', 'true') ? activeStyle : {}}>Phim Chiếu Rạp</Link>
        </div>
        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/history" className="admin-btn" style={{ marginRight: '15px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}><FaHistory /> Lịch sử</Link>
              {user.isAdmin && (
                <Link to="/admin" className="admin-btn" style={{ marginRight: '15px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}><FaUserShield /> Quản trị Admin</Link>
              )}
              <button onClick={logout} className="admin-btn" style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '5px' }}><FaSignOutAlt /> Đăng xuất</button>
            </>
          ) : (
            <>
              <Link to="/register" className="admin-btn" style={{ marginRight: '15px', display: 'inline-flex', alignItems: 'center', gap: '5px' }}><FaUserPlus /> Đăng ký</Link>
              <Link to="/login" className="admin-btn" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><FaSignInAlt /> Đăng nhập</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;