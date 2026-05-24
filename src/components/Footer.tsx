import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__chess-bar chess-bg" />
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">♟</span>
              <div>
                <div className="footer__logo-title">GTA Chess</div>
                <div className="footer__logo-sub">Greater Toronto Area</div>
              </div>
            </div>
            <p className="footer__tagline">
              Your central hub for chess clubs, casual meetups, and public boards across the Greater Toronto Area.
            </p>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/clubs">Formal Clubs</Link></li>
              <li><Link to="/meetups">Informal Meetups</Link></li>
              <li><Link to="/boards">Public Boards</Link></li>
              <li><Link to="/map">Interactive Map</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Community</h4>
            <ul>
              <li><a href="#submit">Submit a Club</a></li>
              <li><a href="#submit">Add a Meetup</a></li>
              <li><a href="#submit">Report a Board</a></li>
              <li><a href="#about">About GTA Chess</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://discord.gg" target="_blank" rel="noreferrer">Discord Server</a></li>
              <li><a href="https://reddit.com" target="_blank" rel="noreferrer">Reddit Community</a></li>
              <li><a href="mailto:hello@gtachess.com">hello@gtachess.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} GTA Chess. Made with ♟ in Toronto.</p>
          <div className="footer__bottom-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
