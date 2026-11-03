"use client";

import { useState } from "react";

export default function Home() {
  const [visivel, setVisivel] = useState(false);

  return (
    <>
      <button
        className="coracao"
        aria-label="Clique no coração"
        onClick={() => setVisivel(true)}
      >
        <svg viewBox="0 0 100 90" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M50 88 C20 65 0 48 0 26 C0 11 11 0 26 0 C36 0 45 6 50 15 C55 6 64 0 74 0 C89 0 100 11 100 26 C100 48 80 65 50 88 Z"
            fill="#e91e63"
          />
        </svg>
        <div className="nomes">
          <span>JEANE</span>
          <span className="e">&amp;</span>
          <span>CHAIANE</span>
        </div>
      </button>

      <div className={`save-the-date ${visivel ? "visivel" : ""}`}>
        <h2>SAVE THE DATE</h2>
        <p>23/04/2027</p>
      </div>
    </>
  );
}
