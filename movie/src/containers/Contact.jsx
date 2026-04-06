import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      alert("Lỗi kết nối máy chủ. Vui lòng thử lại sau!");
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-content">
        <h1>Liên hệ với chúng tôi</h1>
        
        {submitted ? (
          <div className="success-message">
            Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi vào email của bạn trong thời gian sớm nhất.
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Họ và tên</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Nhập tên của bạn..."
              />
            </div>
            
            <div className="form-group">
              <label>Địa chỉ Email</label>
              <input 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="Nhập địa chỉ email..."
              />
            </div>
            
            <div className="form-group">
              <label>Nội dung tin nhắn</label>
              <textarea 
                required 
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Nhập nội dung bạn cần hỗ trợ..."
              ></textarea>
            </div>
            
            <button type="submit" className="btn-submit-contact">Gửi tin nhắn</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;