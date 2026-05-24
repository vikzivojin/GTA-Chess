import React from 'react';
import './Listings.scss';

const BOARDS = [
  {
    name: 'Manor Community Green',
    image: '/images/boards/manor-community-green.jpg',
    boards: 2,
    condition: 'Good',
    noise: 'Quiet',
  },
  {
    name: 'Sheppard East Park',
    image: '/images/boards/sheppard-east-park.jpg',
    boards: 1,
    condition: 'Slightly Worn',
    noise: 'Loud',
  },
  {
    name: 'Seaton Park',
    image: '/images/boards/seaton-park.jpg',
    boards: 5,
    condition: 'Very Worn',
    noise: 'Quiet',
  },
  {
    name: 'Stratford',
    image: '/images/boards/stratford-river.jpg',
    boards: 2,
    condition: 'Good',
    noise: 'Quiet',
  },
];

const CONDITION_ICON: Record<string, string> = {
  'Good':         '✓',
  'Slightly Worn':'△',
  'Very Worn':    '⚠',
};

const NOISE_ICON: Record<string, string> = {
  'Quiet': '🔇',
  'Loud':  '🔊',
};

export default function Boards() {
  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__content">
            <span className="page-hero__tag">♝ Public Spaces</span>
            <h1>Public Chess Boards</h1>
            <p>Permanent chess boards in parks, plazas, and public buildings across the GTA. Free to use, always there.</p>
          </div>
        </div>
      </section>

      <section className="listing-page">
        <div className="container">
          <div className="listing-page__grid">
            {BOARDS.map((board) => (
              <div className="board-card" key={board.name}>
                <div className="board-card__image">
                  <img src={board.image} alt={board.name} />
                  <div className="board-card__img-overlay" />
                </div>
                <div className="board-card__body">
                  <div className="board-card__name">{board.name}</div>
                  <div className="board-card__tags">
                    <span className="board-card__tag">
                      ♟ {board.boards} {board.boards === 1 ? 'Board' : 'Boards'}
                    </span>
                    <span className="board-card__tag">
                      {CONDITION_ICON[board.condition]} {board.condition}
                    </span>
                    <span className="board-card__tag">
                      {NOISE_ICON[board.noise]} {board.noise}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
