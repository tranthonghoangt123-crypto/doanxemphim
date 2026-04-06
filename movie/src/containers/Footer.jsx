import React from 'react';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-socials">
          <a href="#" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" className="social-icon" aria-label="YouTube"><FaYoutube /></a>
        </div>
        
        <div className="footer-links">
          <div className="footer-column">
            <a href="#">Âm thanh và Phụ đề</a>
            <a href="#">Trung tâm đa phương tiện</a>
            <a href="#">Bảo mật</a>
            <Link to="/contact">Liên hệ với chúng tôi</Link>
          </div>
          <div className="footer-column">
            <a href="#">Mô tả Âm thanh</a>
            <a href="#">Quan hệ với nhà đầu tư</a>
            <a href="#">Thông báo pháp lý</a>
          </div>
          <div className="footer-column">
            <a href="#">Trung tâm trợ giúp</a>
            <a href="#">Việc làm</a>
            <a href="#">Tùy chọn cookie</a>
          </div>
          <div className="footer-column">
            <a href="#">Thẻ quà tặng</a>
            <a href="#">Điều khoản sử dụng</a>
            <a href="#">Thông tin doanh nghiệp</a>
          </div>
        </div>
        
        <button className="service-code">Mã dịch vụ</button>
        <p className="copyright">© 2024 Netflix Fake Project - Thực hành MERN Stack. Built with ❤️</p>
      </div>
    </footer>
  );
}
export default Footer;