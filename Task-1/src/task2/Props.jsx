import React from 'react';
import './Props.css';

export default function PropEx(movie1) {
  return (
    <div className="movie-card">
      <h1 className="number">{movie1.number}</h1>

      <div className="card">
        <img src={movie1.url} alt="Movie poster" />
      </div>
    </div>
  );
}