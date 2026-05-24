import React, { useState } from 'react';
import './Listings.scss';

const CLUBS = [
  {
    icon: '♜', name: 'Annex Chess Club', location: '918 Bathurst St (Bloor & Bathurst), Toronto',
    type: 'All levels',
    desc: 'Annex Chess Club is the most well known chess club in Toronto. The club provides lessons, hosts tournaments, and has an extensive chess library.',
    schedule: 'See website', members: null, founded: null,
    website: 'https://annexchessclub.com/',
  },
  {
    icon: '♝', name: 'Chess4Win', location: '730 Cochrane Drive, Markham (Hwy 7 & Hwy 404)',
    type: 'All levels',
    desc: 'Chess4win is a non-profit organization dedicated to hosting various chess tournaments, lessons, and chess social events.',
    schedule: 'See website', members: null, founded: null,
    website: 'https://www.chess4win.ca/home',
  },
];

const TYPES = ['All', 'Competitive', 'Casual', 'University', 'All levels'];

export default function Clubs() {
  const [search, setSearch] = useState('');
  const [active, setActive] = useState('All');

  const filtered = CLUBS.filter(c =>
    (active === 'All' || c.type === active) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) ||
     c.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__content">
            <span className="page-hero__tag">♜ Directory</span>
            <h1>Formal Chess Clubs</h1>
            <p>Established clubs across the GTA with tournaments, leagues, and ongoing programming.</p>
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
                placeholder="Search clubs or locations…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="filter-bar__chips">
              {TYPES.map(t => (
                <button
                  key={t}
                  className={`filter-bar__chip${active === t ? ' filter-bar__chip--active' : ''}`}
                  onClick={() => setActive(t)}
                >
                  {t}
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
              <span className="icon">♟</span>
              <h3>No clubs found</h3>
              <p>Try a different search or filter</p>
            </div>
          ) : (
            <div className="listing-page__grid">
              {filtered.map(club => (
                <div className="club-card" key={club.name}>
                  <div className="club-card__header">
                    <span className="club-card__icon">{club.icon}</span>
                    <div className="club-card__badges">
                      <span className="club-card__badge">{club.type}</span>
                    </div>
                  </div>
                  <div className="club-card__body">
                    <div className="club-card__name">{club.name}</div>
                    <div className="club-card__location">♙ {club.location}</div>
                    <p className="club-card__desc">{club.desc}</p>
                    <div className="club-card__meta">
                      <span>♙ {club.schedule}</span>
                      {club.members && <span>♙ {club.members} members</span>}
                      {club.founded && <span>♙ Est. {club.founded}</span>}
                    </div>
                    {club.website && (
                      <a
                        className="club-card__link"
                        href={club.website}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit website →
                      </a>
                    )}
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
