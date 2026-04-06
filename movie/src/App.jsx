import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import List from './containers/List';
import MovieDetail from './containers/MovieDetail';
import Header from './containers/Header';
import Footer from './containers/Footer';
import Login from './containers/Login';
import Register from './containers/Register';
import AdminDashboard from './containers/AdminDashboard';
import History from './containers/History';
import Contact from './containers/Contact';
import { AuthProvider } from './containers/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<List />} />
              <Route path="/movie/:id" element={<MovieDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/history" element={<History />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Route 404 (Bắt tất cả các đường dẫn URL bị gõ sai) */}
              <Route path="*" element={
                <div className="not-found-page">
                  <h1>404 - Lạc Đường Rồi!</h1>
                  <p style={{marginBottom: '20px', color: '#aaa', fontSize: '1.2rem'}}>Trang bạn đang tìm kiếm không tồn tại trên hệ thống.</p>
                  <Link to="/" style={{ padding: '12px 25px', background: '#e50914', color: 'white', borderRadius: '4px', textDecoration: 'none', fontWeight: 'bold' }}>Trở Về Trang Chủ</Link>
                </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;