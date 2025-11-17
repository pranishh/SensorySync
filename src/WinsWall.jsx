// src/WinsWall.jsx
import React, { useState } from "react";
import "./App.css";
import PostCard from "./PostCard";
import AddPostModal from "./AddPostModal";

const initialWins = [
  {
    id: 1,
    text: "Had my first therapy session today.",
    time: "2h ago",
    category: "Therapy Progress",
    hearts: 3,
    sprouts: 1,
    thumbs: 2,
  },
  {
    id: 2,
    text: "No panic attack this morning!",
    time: "5h ago",
    category: "Small Win",
    hearts: 12,
    sprouts: 4,
    thumbs: 1,
  },
  {
    id: 3,
    text: "My son slept through the night :)",
    time: "Yesterday",
    category: "Parenting",
    hearts: 7,
    sprouts: 3,
    thumbs: 1,
  },
];

const WinsWall = () => {
  const [wins, setWins] = useState(initialWins);
  const [showModal, setShowModal] = useState(false);

  const handleAddWin = (text, category) => {
    const newWin = {
      id: wins.length + 1,
      text,
      time: "Just now",
      category,
      hearts: 0,
      sprouts: 0,
      thumbs: 0,
    };
    setWins([newWin, ...wins]);
  };

  return (
    <div className="screen wins-screen">
      <div className="wins-header">
        <h1 className="wins-title">Wins Wall</h1>
        <p className="wins-subtitle">
          Anonymous wins from people on their healing journey
        </p>
      </div>

      <div className="screen-body wins-body">
        <div className="wins-feed">
          {wins.map((win) => (
            <PostCard key={win.id} win={win} />
          ))}
        </div>
      </div>

      <button className="wins-fab" onClick={() => setShowModal(true)}>
        +
      </button>

      {showModal && (
        <AddPostModal
          onClose={() => setShowModal(false)}
          onPost={(text, category) => {
            handleAddWin(text, category);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
};

export default WinsWall;
