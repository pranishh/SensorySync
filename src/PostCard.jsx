// src/PostCard.jsx
import React, { useState } from "react";

const PostCard = ({ win }) => {
  const [hearts, setHearts] = useState(win.hearts || 0);
  const [sprouts, setSprouts] = useState(win.sprouts || 0);
  const [thumbs, setThumbs] = useState(win.thumbs || 0);

  return (
    <div className="card win-card">
      <div className="win-header">
        <div className="win-user">Anonymous User</div>
        <div className="win-chip">{win.category}</div>
      </div>

      <div className="win-text">{win.text}</div>
      <div className="win-time">{win.time}</div>

      <div className="win-reactions">
        <button
          className="reaction-btn"
          onClick={() => setHearts(hearts + 1)}
        >
          <span>❤️</span>
          <span>{hearts}</span>
        </button>
        <button
          className="reaction-btn"
          onClick={() => setSprouts(sprouts + 1)}
        >
          <span>🌱</span>
          <span>{sprouts}</span>
        </button>
        <button
          className="reaction-btn"
          onClick={() => setThumbs(thumbs + 1)}
        >
          <span>👍</span>
          <span>{thumbs}</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
