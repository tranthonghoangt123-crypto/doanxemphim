import React from 'react';
import { Link } from 'react-router-dom';

function Card({ movie }) {
  return (
    <div className="movie-card">
      {/* Dùng Link để chuyển hướng sang trang chi tiết với _id của MongoDB */}
      <Link to={`/movie/${movie._id}`}>
        <img src={movie.img.src} alt={movie.img.alt} className="movie-poster" />
        <div className="movie-info">
          <h3>{movie.title} ({movie.year})</h3>
          <p>Ranking: #{movie.ranking}</p>
          <p>Nhà phân phối: {movie.distributor}</p>
          <p>Doanh thu: {movie.amount}</p>
        </div>
      </Link>
    </div>
  );
}

export default Card;