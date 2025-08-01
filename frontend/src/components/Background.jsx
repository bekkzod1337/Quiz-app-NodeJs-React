import React from "react";

const GRID_SIZE = 70;
const COLUMNS = Math.ceil(window.innerWidth / GRID_SIZE);
const ROWS = Math.ceil(window.innerHeight / GRID_SIZE);

const Background = () => {
  const squares = [];

  for (let i = 0; i < COLUMNS * ROWS; i++) {
    const x = i % COLUMNS;
    const delay = Math.random() * 5; // Har kvadratda random delay
    const duration = 5 + Math.random() * 5; // Random harakat vaqti

    squares.push(
      <div
        key={i}
        className="glow-square"
        style={{
          width: GRID_SIZE,
          height: GRID_SIZE,
          position: "absolute",
          top: -GRID_SIZE,
          left: x * GRID_SIZE,
          border: "1px solid rgba(0, 200, 255, 0.4)",
          boxShadow: "0 0 10px rgba(0, 200, 255, 0.7)",
          animation: `fallDown ${duration}s linear ${delay}s infinite`,
        }}
      />
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {squares}
    </div>
  );
};

export default Background;
