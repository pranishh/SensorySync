// src/AddPostModal.jsx
import React, { useState } from "react";

const AddPostModal = ({ onClose, onPost }) => {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Small Win");

  const handleSubmit = () => {
    if (!text.trim()) return;
    onPost(text, category);
    setText("");
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <h2 className="modal-title">Share your win</h2>
        <p className="modal-text">
          Post a small win anonymously. This helps other families feel less
          alone.
        </p>

        <textarea
          className="modal-textarea"
          placeholder="Today we..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="modal-select-row">
          <label className="modal-select-label">Category</label>
          <select
            className="modal-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Small Win</option>
            <option>Therapy Progress</option>
            <option>Parenting</option>
            <option>Daily Mood</option>
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Post Anonymously
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPostModal;
