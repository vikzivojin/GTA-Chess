import React, { useState } from 'react';
import './Listings.scss';

const CLUBS = [
  {
    icon: '♝', name: 'Annex Chess Club', location: '918 Bathurst St, Toronto',
    type: 'All levels',
    desc: 'Annex Chess Club is the most well known chess club in Toronto. The club provides lessons, hosts tournaments, and has an extensive chess library.',
    founded: null,
    website: 'https://annexchessclub.com/',
  },
  {
    icon: '♝', name: 'Burlington Chess Club', location: 'Wellington Square United Church, 2121 Caroline Street Burlington',
    type: 'All levels',
    desc: 'Welcome to the Burlington Chess Club, where we play CFC-Rated tournaments as well as casual chess. We meet every Tuesday night from 7:15 pm until 10:30 pm.',
    founded: null,
    website: 'https://burlingtonchessclub.com/',
  },
  {
    icon: '♝', name: 'Chess4Win', location: '730 Cochrane Drive, Markham',
    type: 'All levels',
    desc: 'Chess4win is a non-profit organization dedicated to hosting various chess tournaments, lessons, and chess social events.',
    founded: null,
    website: 'https://www.chess4win.ca/home',
  },
  {
    icon: '♝', name: 'ChessUA Club', location: '340 Henry St, Unit 12, Brantford',
    type: 'All levels',
    desc: 'ChessUA Club offers private and group chess lessons in Brantford and online chess classes, CFC-tournaments, CYCC-qualifiers, chess camps and chess lectures.',
    founded: null,
    website: 'https://chessuaclub.com/',
  },
  {
    icon: '♝', name: 'Eagle Minds', location: 'Wellington Square United Church, 2121 Caroline Street Burlington',
    type: 'All levels',
    desc: 'EagleMinds has an aim of promoting Chess, Education, Arts and Sports in Canada.',
    founded: null,
    website: 'https://www.ieagleminds.com/',
  },
  {
    icon: '♝', name: 'Goderich Chess Club', location: '52 Montreal St, Goderich',
    type: 'All levels',
    desc: 'Whether you are a seasoned player looking to sharpen your skills or a newcomer eager to learn the game, this is the perfect opportunity to immerse yourself in the fascinating world of chess. Our club provides a friendly and supportive environment, allowing members to engage in fun and challenging matches while making new friends along the way.',
    founded: null,
    website: 'https://goderichchessclub.com/',
  },
  {
    icon: '♝', name: 'The Knights of Chess', location: '5231 Yonge St., #202, North York',
    type: 'Youth',
    desc: 'We provide a fun and challenging environment, with the emphasis on chess, to improve the thinking skills of children and young teenagers on weekends and after school hours.',
    founded: null,
    website: 'https://sites.google.com/site/theknightsofchess/',
  },
  {
    icon: '♝', name: 'London Chess Club', location: 'Kiwanis Senior\'s Community Centre, 78 Riverside Drive London',
    type: 'All levels',
    desc: 'The London Chess Club is open to players of all ages and abilities. We host regular blitz and rapid chess tournaments, as well as a variety of lectures, simuls and team competitions.',
    founded: null,
    website: 'https://londonchess.ca/',
  },
  {
    icon: '♝', name: 'Markham Chess Club', location: '205-1020 Denison St, Markham',
    type: 'All levels',
    desc: 'Welcome to the Markham Chess Club, a not-for-profit organization dedicated to promoting the game of chess in the city of Markham, Ontario. Our mission is to empower minds, build relationships, and promote chess through a variety of initiatives and activities.',
    founded: null,
    website: 'https://markhamchess.ca/',
  },
  {
    icon: '♝', name: 'Maverick Youth Chess Club', location: '205-1020 Denison St, Markham',
    type: 'Youth',
    desc: 'A dynamic club designed to nurture young players through regular practice sessions, internal tournaments, and skill-building activities.',
    founded: null,
    website: 'https://mavericklearning.ca/chess/',
  },
  {
    icon: '♝', name: 'Mississauga Chess Club', location: '1444 Dundas Crescent, Mississauga',
    type: 'All levels',
    desc: 'The Mississauga Chess Club is the biggest chess club in Canada with players ranging in strength from beginner to master. All age groups are represented through a youth and adult club. Whether you are a beginner or an experienced player, Mississauga Chess Club offers you a great way to meet people and have some fun. CFC membership is not required to play casual games.',
    founded: null,
    website: 'https://www.mississaugachessclub.ca/',
  },
  {
    icon: '♝', name: 'Oakville Chess Club', location: 'Walton United Church, Youth Hall, 2489 Lakeshore Road West, Oakville',
    type: 'All levels',
    desc: 'Get ready to build exciting connections with other club members. Come to the club each week to elevate your game and connect with other chess players.',
    founded: null,
    website: 'https://oakvillechessclub.ca/',
  },
  {
    icon: '♝', name: 'Scarborough Chess Club', location: 'Birkdale Community Centre 1299 Ellesmere Road Scarborough',
    type: 'All levels',
    desc: 'We are a volunteer-run chess club located in the Scarborough area of Toronto. Founded in 1960, the Scarborough Chess Club is proud to be one of the longest running community-based chess clubs in Canada.',
    founded: '1960',
    website: 'https://scarboroughchessclub.ca/',
  },
  {
    icon: '♝', name: 'Seneca Hill Chess', location: 'St. Timothy Catholic School, 25 Rochelle Crescent, North York',
    type: 'All levels',
    desc: 'We are a volunteer-run chess club located in the Scarborough area of Toronto. Founded in 1960, the Scarborough Chess Club is proud to be one of the longest running community-based chess clubs in Canada.',
    founded: null,
    website: 'https://scarboroughchessclub.ca/',
  },
  {
    icon: '♝', name: 'Toronto Chess Centre', location: 'Manulife Centre - 44 Charles St W, 31st Floor / St. Robert Catholic High School - 8101 Leslie St.',
    type: 'All levels',
    desc: 'Our goal is to foster a vibrant and inclusive chess community that will be open to everyone.',
    founded: '2023',
    website: 'https://victorychessclub.ca/',
  },
  {
    icon: '♝', name: 'Victory Chess Club', location: '590 Rathburn Rd, Etobicoke / 2 Orianna Dr, Etobicoke',
    type: 'Youth',
    desc: 'Welcome to Victory Chess Club in Etobicoke! We host rated chess tournaments for kids and teens under 18.',
    founded: null,
    website: 'https://victorychessclub.ca/',
  },
  {
    icon: '♝', name: 'Willowdale Chess Club', location: 'Earl Bales Community Centre, 4169 Bathurst St, North York',
    type: 'All levels',
    desc: 'We are a volunteer-run chess club located in the North York area of Toronto. Founded more than 40 years ago, the Willowdale Chess Club is proud to be one of the longest running community-based chess clubs in Canada.',
    founded: null,
    website: 'https://willowdalechess.blogspot.com/',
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
