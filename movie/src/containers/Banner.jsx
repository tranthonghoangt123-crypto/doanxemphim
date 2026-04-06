import React from 'react';
import { useNavigate } from 'react-router-dom';

function Banner({ banner }) {
  const navigate = useNavigate();

  if (!banner) return null;

  const handleClick = () => {
    if (!banner.linkUrl) return;
    
    // Phân biệt link ngoài (http) và link nội bộ (/)
    if (banner.linkUrl.startsWith('http')) {
      window.open(banner.linkUrl, '_blank', 'noopener,noreferrer');
    } else {
      navigate(banner.linkUrl);
    }
  };

  return (
    <div 
      className="banner" 
      onClick={handleClick}
      style={{
        backgroundImage: `url(${banner.imgSrc})`,
        cursor: banner.linkUrl ? 'pointer' : 'default'
      }}
    >
      <div className="banner-contents">
        <h1 className="banner-title">{banner.title}</h1>
        <p className="banner-description">{banner.description}</p>
      </div>
      <div className="banner-fadeBottom" />
    </div>
  );
}
export default Banner;