import React, { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Navbar.scss';

const NAV_LINKS = [
  { path: '/',        label: 'Home',     icon: '♟' },
  { path: '/clubs',   label: 'Clubs',    icon: '♜' },
  { path: '/meetups', label: 'Meetups',  icon: '♞' },
  { path: '/boards',  label: 'Boards',   icon: '♝' },
  { path: '/map',     label: 'Map',      icon: '♛' },
];

export default function Navbar() {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [pickerOpen, setPickerOpen]   = useState(false);
  const { primaryColor, setPrimaryColor, presetColors } = useTheme();
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close picker on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo */}
        <NavLink to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <div className="navbar__logo-icon">♟</div>
          <div className="navbar__logo-text">
            <span className="navbar__logo-title">GTA Chess</span>
            <span className="navbar__logo-sub">Greater Toronto Area</span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <ul className="navbar__links">
          {NAV_LINKS.map(({ path, label, icon }) => (
            <li key={path} className="navbar__link">
              <NavLink to={path} end={path === '/'}>
                <span className="link-icon">{icon}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="navbar__right">
          {/* Theme Picker */}
          <div className="theme-picker" ref={pickerRef}>
            <button
              className="navbar__theme-btn"
              onClick={() => setPickerOpen(p => !p)}
              aria-label="Change theme colour"
            >
              <span className="swatch" />
              Theme
            </button>

            {pickerOpen && (
              <div className="theme-picker__dropdown">
                <div className="theme-picker__title">Choose Colour</div>
                <div className="theme-picker__swatches">
                  {presetColors.map(({ label, value }) => (
                    <button
                      key={value}
                      className={`theme-picker__swatch${primaryColor === value ? ' theme-picker__swatch--active' : ''}`}
                      style={{ background: value }}
                      title={label}
                      onClick={() => { setPrimaryColor(value); setPickerOpen(false); }}
                    />
                  ))}
                </div>
                <div className="theme-picker__custom">
                  <label htmlFor="custom-color">Custom</label>
                  <input
                    id="custom-color"
                    type="color"
                    value={primaryColor}
                    onChange={e => setPrimaryColor(e.target.value)}
                  />
                  <span style={{ fontSize: '0.7rem', color: '#666', fontFamily: 'DM Mono, monospace' }}>
                    {primaryColor}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        <ul>
          {NAV_LINKS.map(({ path, label, icon }) => (
            <li key={path}>
              <NavLink to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>
                <span>{icon}</span> {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
