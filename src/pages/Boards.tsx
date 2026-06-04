import React, { useState } from 'react';
import './Listings.scss';

const BOARDS = [
  { name: 'Cawthra Playground',                area: 'Old Toronto',   boards: 1, condition: 'Good',          noise: 'Quiet', image: '/images/boards/cawthra-playground.jpg' },
  { name: 'Charles G. Williams Park',          area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/charles-g-williams-park.jpg' },
  { name: 'Cruickshank Park',                  area: 'York',          boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/cruickshank-park.jpg' },
  { name: 'Don Panos Parkette',                area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/don-panos-parkette.jpg' },
  { name: 'Driftwood Community Centre',        area: 'North York',    boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/driftwood-community-centre.jpg' },
  { name: 'Dufferin Grove Park',               area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/dufferin-grove-park.jpg' },
  { name: 'Dundas St. Clarens Parkette',       area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/dundas-st-clarens-parkette.jpg' },
  { name: 'Dundas Watkinson Parkette',         area: 'North York',    boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/watkinson-parkette.jpg' },
  { name: 'Ernie Lustig Rainbow Park',         area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/rainbow-park.jpg' },
  { name: 'Fairhaven Park',                    area: 'Etobicoke',     boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/fairhaven-park.jpg' },
  { name: 'Gord and Irene Risk Community Centre', area: 'North York', boards: 1, condition: 'Good',          noise: 'Quiet', image: '/images/boards/gord-and-irene-risk-park.jpg' },
  { name: 'Grandravine Community Centre',      area: 'North York',    boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/grandravine-community-centre.jpg' },
  { name: 'Harrison-Dovercourt Parkette',      area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/harrison-dovercourt-parkette.jpg' },
  { name: 'Hidden Trail Park',                 area: 'North York',    boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/hidden-trail-park.jpg' },
  { name: 'Hillsdale Avenue Park',             area: 'Old Toronto',   boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/hillsdale-avenue-park.jpg' },
  { name: 'Humber Arboretum',                  area: 'Etobicoke',     boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/humber-arboretum.jpg' },
  { name: 'Humbertown Park',                   area: 'Etobicoke',     boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/humbertown-park.jpg' },
  { name: 'Irving W. Chapley Community Centre',area: 'North York',    boards: 3, condition: 'Good',          noise: 'Quiet', image: '/images/boards/irving-w-chapley-park.jpg' },
  { name: 'Jamie Bell Adventure Playground',   area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/jamie-bell-adventure-playground.jpg' },
  { name: 'Jane/Sheppard Library',             area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/jane-sheppard-library.jpg' },
  { name: 'Kenaston Park',                     area: 'North York',    boards: 2, condition: 'Good',          noise: 'Loud',  image: '/images/boards/kenaston-park.jpg' },
  { name: 'La Rose Park',                      area: 'Etobicoke',     boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/la-rose-park.jpg' },
  { name: 'Malta Park',                        area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/malta-park.jpg' },
  { name: 'Manor Community Green',             area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/manor-community-green.jpg' },
  { name: 'Maple Leaf Park',                   area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/maple-leaf-park.jpg' },
  { name: 'Margaret Fairley Park',             area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/margaret-fairley-park.jpg' },
  { name: 'Matt Cohen Park',                   area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/matt-cohen-park.jpg' },
  { name: 'McAllister Park',                   area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/mcallister-park.jpg' },
  { name: 'Oakdale Community Centre',          area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/oakdale-park-community-centre.jpg' },
  { name: 'Oakwood Village Library',           area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/oakwood-village.jpg' },
  { name: 'Port Rowan Lookout',                area: 'Port Rowan',    boards: 1, condition: 'Good',          noise: 'Quiet', image: '/images/boards/port-rowan.jpg' },
  { name: 'Ramsden Park',                      area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/ramsden-park.jpg' },
  { name: 'Roseneath Park',                    area: 'York',          boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/roseneath-park.jpg' },
  { name: 'Rustic Park',                       area: 'North York',    boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/rustic-park.jpg' },
  { name: 'Seaton Park',                       area: 'Old Toronto',   boards: 5, condition: 'Very Worn',     noise: 'Quiet', image: '/images/boards/seaton-park.jpg' },
  { name: 'Serena Gundy Park',                 area: 'East York',     boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/serena-gundy-park.jpg' },
  { name: 'Sheppard East Park',                area: 'Scarborough',   boards: 1, condition: 'Slightly Worn', noise: 'Loud',  image: '/images/boards/sheppard-east-park.jpg' },
  { name: 'Stonehouse Park',                   area: 'Etobicoke',     boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/stonehouse-park.jpg' },
  { name: 'Stratford',                         area: 'Stratford, ON', boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/stratford-river.jpg' },
  { name: 'Symington Avenue Park',             area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/symington-avenue-playground.jpg' },
  { name: 'Toronto Carpet Factory',            area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/toronto-carpet-factory.jpg' },
  { name: 'Wadsworth Park',                    area: 'Old Toronto',   boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/wadsworth-park.jpg' },
  { name: 'Zorra Park',                        area: 'Etobicoke',     boards: 2, condition: 'Good',          noise: 'Quiet', image: '/images/boards/zorra-park.jpg' },
];

const AREAS = ['All', 'Old Toronto', 'North York', 'Etobicoke', 'York', 'East York', 'Scarborough', 'Stratford, ON', 'Port Rowan'];
const CONDITIONS = ['All', 'Good', 'Slightly Worn', 'Very Worn'];

export default function Boards() {
  const [search, setSearch]       = useState('');
  const [area, setArea]           = useState('All');
  const [condition, setCondition] = useState('All');

  const filtered = BOARDS.filter(b =>
    (area === 'All' || b.area === area) &&
    (condition === 'All' || b.condition === condition) &&
    b.name.toLowerCase().includes(search.toLowerCase())
  );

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

      <div className="filter-bar">
        <div className="container">
          <div className="filter-bar__inner">
            <div className="filter-bar__search">
              <span className="filter-bar__search-icon">♟</span>
              <input
                type="text"
                placeholder="Search boards…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="filter-bar__chips">
              {AREAS.map(a => (
                <button
                  key={a}
                  className={`filter-bar__chip${area === a ? ' filter-bar__chip--active' : ''}`}
                  onClick={() => setArea(a)}
                >
                  {a}
                </button>
              ))}
            </div>
            <div className="filter-bar__chips">
              {CONDITIONS.map(c => (
                <button
                  key={c}
                  className={`filter-bar__chip${condition === c ? ' filter-bar__chip--active' : ''}`}
                  onClick={() => setCondition(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="listing-page">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="listing-page__empty">
              <span className="icon">♜</span>
              <h3>No boards found</h3>
              <p>Try a different search or filter</p>
            </div>
          ) : (
            <div className="listing-page__grid">
              {filtered.map((board) => (
                <div className="board-card" key={board.name}>
                  <div className="board-card__image">
                    <img src={board.image} alt={board.name} />
                    <div className="board-card__img-overlay" />
                  </div>
                  <div className="board-card__body">
                    <div className="board-card__name">{board.name}</div>
                    <div className="board-card__address">♙ {board.area}</div>
                    <div className="board-card__tags">
                      <span className="board-card__tag">♟ {board.boards} {board.boards === 1 ? 'Board' : 'Boards'}</span>
                      <span className="board-card__tag">♙ {board.condition}</span>
                      <span className="board-card__tag">♙ {board.noise}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
