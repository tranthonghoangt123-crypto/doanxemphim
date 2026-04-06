import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from './AuthContext';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.message || 'Đăng nhập thất bại');
      
      // Lưu trạng thái đăng nhập vào Context
      login(data.user, data.token);
      
      // Chuyển hướng sang trang Admin
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Đăng Nhập Quản Trị</h2>
        {error && <div className="auth-error">{error}</div>}
        <div className="form-group">
          <input type="text" placeholder="Tên đăng nhập (VD: admin)" value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <input 
            type={showPassword ? "text" : "password"} 
            placeholder="Mật khẩu (VD: 123456)" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type="button" className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Ẩn" : "Hiện"}
          </button>
        </div>
        <button type="submit" className="auth-submit">Đăng Nhập</button>
        
        <div style={{ marginTop: '15px', textAlign: 'center' }}>
          <span style={{ color: '#aaa' }}>Chưa có tài khoản? </span>
          <Link to="/register" style={{ color: '#e50914', fontWeight: 'bold' }}>Đăng ký ngay</Link>
        </div>
      </form>
    </div>
  );
}

export default Login;