import React from 'react';
import { Link } from 'react-router-dom';
import './Home.scss';

const CLUBS = [
  { icon: '♝', name: 'Annex Chess Club',       location: 'Bloor & Bathurst, Toronto', type: 'All levels' },
  { icon: '♝', name: 'Burlington Chess Club',   location: 'Burlington',                type: 'All levels' },
  { icon: '♝', name: 'Chess4Win',               location: 'Markham',                   type: 'All levels' },
  { icon: '♝', name: 'Mississauga Chess Club',  location: 'Mississauga',               type: 'All levels' },
  { icon: '♝', name: 'Scarborough Chess Club',  location: 'Scarborough',               type: 'All levels' },
  { icon: '♝', name: 'Willowdale Chess Club',   location: 'North York',                type: 'All levels' },
];

const MEETUPS = [
  { icon: '♟', name: 'Pub Chess at the Madison',     location: 'Madison Ave Pub · Wed 7:45pm',           type: 'Pub' },
  { icon: '♜', name: 'Pub Chess at Liberty Village', location: 'Left Field Brewery · Tue 8pm',           type: 'Pub' },
  { icon: '♝', name: 'Chess in the Park',            location: 'Parks/Coffee Shops · Sat & Sun 1:30pm',  type: 'Outdoor' },
  { icon: '♞', name: 'Hart House Chess Club',        location: 'Hart House, UofT · Fri 4pm',             type: 'University' },
  { icon: '♜', name: 'Dufferin Mall Chess Club',     location: 'Dufferin Mall · Tue 6:15pm',             type: 'Casual' },
  { icon: '♜', name: 'Elmira Chess Club',            location: 'Woolwich Memorial Centre · Sun 12:30pm', type: 'Casual' },
];

const BOARDS = [
  { icon: '♝', name: 'Manor Community Green', location: 'Toronto',   boards: 2, condition: 'Good' },
  { icon: '♝', name: 'Sheppard East Park',    location: 'Toronto',   boards: 1, condition: 'Slightly Worn' },
  { icon: '♝', name: 'Seaton Park',           location: 'Toronto',   boards: 5, condition: 'Very Worn' },
  { icon: '♝', name: 'Stratford',             location: 'Stratford', boards: 2, condition: 'Good' },
];

export default function Home() {
  return (
    <div className="page-wrapper">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__glow" />
        <div className="container">
          <div className="hero__content">
            <h1 className="hero__title">
              Chess is everywhere<br />
              in Toronto.<br />
              Find your game.
            </h1>
            <p className="hero__subtitle">
              Discover formal clubs, casual meetups, and public chess boards across the GTA.
            </p>
            <div className="hero__ctas">
              <Link to="/map" className="hero__btn-primary">
                ♟ Explore the Map
              </Link>
              <Link to="/clubs" className="hero__btn-outline">
                Browse Clubs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ─────────────────────────────────── */}
      <section className="features section">
        <div className="container">
          <div className="section__header">
            <h2>Everything chess in the GTA</h2>
            <p>Whether you're a grandmaster or just learning, the GTA chess scene has something for you.</p>
          </div>
          <div className="features__grid">
            <Link to="/clubs" className="feature-card">
              <div className="feature-card__icon">♜</div>
              <div className="feature-card__title">Formal Clubs</div>
              <p className="feature-card__desc">
                Established chess clubs with regular tournaments, rating events, and membership programs. From beginner-friendly to competitive leagues.
              </p>
              <div className="feature-card__meta">
                <span className="feature-card__count">17 clubs</span>
                <span className="feature-card__arrow">→</span>
              </div>
            </Link>

            <Link to="/meetups" className="feature-card">
              <div className="feature-card__icon">♞</div>
              <div className="feature-card__title">Casual Meetups</div>
              <p className="feature-card__desc">
                Drop-in games at coffee shops, parks, and community spaces. No commitment needed — just show up and play.
              </p>
              <div className="feature-card__meta">
                <span className="feature-card__count">7 weekly</span>
                <span className="feature-card__arrow">→</span>
              </div>
            </Link>

            <Link to="/boards" className="feature-card">
              <div className="feature-card__icon">♝</div>
              <div className="feature-card__title">Public Boards</div>
              <p className="feature-card__desc">
                Permanent outdoor and indoor chess boards in parks, libraries, and public spaces across the GTA, with photos and directions.
              </p>
              <div className="feature-card__meta">
                <span className="feature-card__count">4 boards</span>
                <span className="feature-card__arrow">→</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Previews ──────────────────────────────────────── */}
      <section className="preview section">
        <div className="container">
          <div className="preview__grid">

            <div className="preview-list">
              <div className="preview-list__header">
                <h3>Clubs</h3>
                <Link to="/clubs">View all →</Link>
              </div>
              <div className="preview-list__items">
                {CLUBS.map(c => (
                  <Link to="/clubs" className="preview-item" key={c.name}>
                    <div className="preview-item__icon">{c.icon}</div>
                    <div className="preview-item__content">
                      <div className="preview-item__name">{c.name}</div>
                      <div className="preview-item__detail">♙ {c.location}</div>
                    </div>
                    <span className="preview-item__tag">{c.type}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="preview-list">
              <div className="preview-list__header">
                <h3>Meetups</h3>
                <Link to="/meetups">View all →</Link>
              </div>
              <div className="preview-list__items">
                {MEETUPS.map(m => (
                  <Link to="/meetups" className="preview-item" key={m.name}>
                    <div className="preview-item__icon">{m.icon}</div>
                    <div className="preview-item__content">
                      <div className="preview-item__name">{m.name}</div>
                      <div className="preview-item__detail">{m.location}</div>
                    </div>
                    <span className="preview-item__tag">{m.type}</span>
                  </Link>
                ))}
              </div>
            </div>

          </div>

          {/* ── Boards Preview ──────────────────────────── */}
          <div className="preview-list" style={{ marginTop: '2rem' }}>
            <div className="preview-list__header">
              <h3>Public Boards</h3>
              <Link to="/boards">View all →</Link>
            </div>
            <div className="preview-list__items">
              {BOARDS.map(b => (
                <Link to="/boards" className="preview-item" key={b.name}>
                  <div className="preview-item__icon">{b.icon}</div>
                  <div className="preview-item__content">
                    <div className="preview-item__name">{b.name}</div>
                    <div className="preview-item__detail">♙ {b.location} · {b.boards} {b.boards === 1 ? 'board' : 'boards'}</div>
                  </div>
                  <span className="preview-item__tag">{b.condition}</span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────── */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-banner__content">
            <h2>Know a club, meetup, or board?</h2>
            <p>Help grow the GTA chess community by submitting a listing — it's free and takes two minutes.</p>
            <a href="#submit" className="cta-banner__btn">Submit a Listing ♟</a>
          </div>
        </div>
      </section>

    </div>
  );
}
