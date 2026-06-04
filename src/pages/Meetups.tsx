import React, { useState } from 'react';
import './Listings.scss';

const MEETUPS = [
  {
    icon: '♝', name: 'Chess in the Park', type: 'Outdoor',
    desc: 'Alternating Saturday/Sunday meetup in Toronto parks during summer and coffee shops in winter. Check the website each week for the current location.',
    location: 'Parks (summer) / Coffee shops (winter)', day: 'Sat & Sun (alternating)', time: '1:30 PM', freq: 'Weekly',
    timeControl: '5+5', rounds: 7, price: 'Free (please buy something at the coffee shop)',
    website: 'https://www.facebook.com/groups/chessinthepark',
  },
  {
    icon: '♜', name: 'Dufferin Mall Chess Club', type: 'Casual',
    desc: 'Casual drop-in chess at Dufferin Mall food court',
    location: 'Dufferin Mall Food Court', day: 'Tuesdays', time: '6:15 PM', freq: 'Weekly',
    timeControl: 'Any', rounds: null, price: 'Free',
    website: 'https://www.instagram.com/chess.dufferinmall/',
  },
  {
    icon: '♜', name: 'Elmira Chess Club', type: 'Casual',
    desc: 'A small but passionate group of players who meet in the Hub room of Woolwich Memorial Centre every Sunday.',
    location: 'Elmira Ontario\'s Woolwich Memorial Centre ', day: 'Sundays', time: '12:30 PM', freq: 'Weekly',
    timeControl: 'Any', rounds: null, price: 'Free',
    website: 'https://elmira-chess-club.up.railway.app/',
  },
  {
    icon: '♞', name: 'Hart House Chess Club', type: 'University',
    desc: 'Casual drop-in chess at the University of Toronto\'s Hart House. Open to the public.',
    location: 'Hart House, University of Toronto', day: 'Fridays', time: '4:00 PM', freq: 'Weekly',
    timeControl: 'Any', rounds: 'Casual play', price: 'Free',
    website: 'https://harthousechess.com/',
  },
  {
    icon: '♟', name: 'Pub Chess at the Madison', type: 'Pub',
    desc: 'Weekly blitz pub chess tournament at the Madison Avenue Pub. Entry includes a food and drink ticket.',
    location: 'Madison Avenue Pub', day: 'Wednesdays', time: '7:45 PM', freq: 'Weekly',
    timeControl: '3+2', rounds: 5, price: '$15 (includes food/drink ticket)',
    website: 'https://www.instagram.com/pubchesstoronto/',
  },
  {
    icon: '♜', name: 'Pub Chess at Liberty Village', type: 'Pub',
    desc: 'Weekly blitz tournament in Liberty Village at Left Field Brewery.',
    location: 'Left Field Brewery, Liberty Village', day: 'Tuesdays', time: '8:00 PM', freq: 'Weekly',
    timeControl: '3+2', rounds: 5, price: '$10',
    website: 'https://www.instagram.com/pubchesstoronto/',
  },
  {
    icon: '♜', name: 'Simcoe County Liberty Village', type: 'Library',
    desc: 'Casual chess on the 1st and 3rd Wednesday of each month',
    location: 'Left Field Brewery, Liberty Village', day: '1st and 3rd Wedsdays', time: '6:30 PM', freq: 'Semi-monthly',
    timeControl: 'Casual', rounds: null, price: 'Free',
    website: 'https://www.facebook.com/profile.php?id=61556847945428',
  },
  
  
];

const TYPES = ['All', 'Pub', 'Outdoor', 'University', 'Casual', 'Library'];

export default function Meetups() {
  const [search, setSearch] = useState('');
  const [active, setActive] = useState('All');

  const filtered = MEETUPS.filter(m =>
    (active === 'All' || m.type === active) &&
    (m.name.toLowerCase().includes(search.toLowerCase()) ||
     m.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__content">
            <span className="page-hero__tag">♟ Community</span>
            <h1>Casual Meetups</h1>
            <p>Informal chess gatherings across the GTA. No registration. just show up and play.</p>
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
                placeholder="Search meetups or neighbourhoods…"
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
              <h3>No meetups found</h3>
              <p>Try a different search or filter</p>
            </div>
          ) : (
            <div className="listing-page__grid">
              {filtered.map(m => (
                <div className="meetup-card" key={m.name}>
                  <div className="meetup-card__top">
                    <div className="meetup-card__icon">{m.icon}</div>
                    <div className="meetup-card__info">
                      <div className="meetup-card__name">{m.name}</div>
                      <span className="meetup-card__type">{m.type}</span>
                    </div>
                  </div>
                  <p className="meetup-card__desc">{m.desc}</p>
                  <div className="meetup-card__details">
                    <span>♙ {m.location}</span>
                    <span>♙ {m.day} at {m.time}</span>
                    <span>♙ {m.timeControl} · {m.rounds} rounds</span>
                    <span>♙ {m.price}</span>
                  </div>
                  {m.website && (
                    <a
                      className="meetup-card__link"
                      href={m.website}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Website →
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
