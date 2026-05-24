import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.scss';

// Fix Leaflet's broken default icon paths when bundled with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl:       require('leaflet/dist/images/marker-icon.png'),
  shadowUrl:     require('leaflet/dist/images/marker-shadow.png'),
});

// ── Custom coloured div icons ─────────────────────────────────────────────
function makeIcon(color: string, symbol: string) {
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width:36px; height:36px;
        background:${color};
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        border:2px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex; align-items:center; justify-content:center;
      ">
        <span style="transform:rotate(45deg); font-size:16px; line-height:1;">${symbol}</span>
      </div>`,
    iconSize:   [36, 36],
    iconAnchor: [18, 36],
    popupAnchor:[0, -38],
  });
}

const LOCATIONS = [
  { type: 'club',   name: 'Annex Chess Club',             area: 'Bloor & Bathurst', lat: 43.6647, lng: -79.4130, desc: 'All levels · see website',           website: 'https://annexchessclub.com/' },
  { type: 'club',   name: 'Chess4Win',                    area: 'Markham',          lat: 43.8263, lng: -79.3390, desc: 'All levels · see website',           website: 'https://www.chess4win.ca/home' },
  { type: 'meetup', name: 'Pub Chess at the Madison',     area: 'Annex',            lat: 43.6674, lng: -79.4043, desc: 'Wed 7:45pm · 3+2 · $15',            website: 'https://www.instagram.com/pubchesstoronto/' },
  { type: 'meetup', name: 'Pub Chess at Liberty Village', area: 'Liberty Village',  lat: 43.6382, lng: -79.4207, desc: 'Tue 8pm · 3+2 · $10',               website: 'https://www.instagram.com/pubchesstoronto/' },
  { type: 'meetup', name: 'Hart House Chess Club',        area: 'UofT',             lat: 43.6651, lng: -79.3956, desc: 'Fri 4pm · Free',                    website: 'https://harthousechess.com/' },
  { type: 'board',  name: 'Manor Community Green',        area: 'North York',       lat: 43.7210,   lng: -79.3760,   desc: '2 boards · Good · Quiet',         image: '/images/boards/manor-community-green.jpg' },
  { type: 'board',  name: 'Sheppard East Park',           area: 'Scarborough',      lat: 43.7729,   lng: -79.2573,   desc: '1 board · Slightly Worn · Loud',   image: '/images/boards/sheppard-east-park.jpg' },
  { type: 'board',  name: 'Seaton Park',                  area: 'Rosedale',         lat: 43.6893,   lng: -79.3783,   desc: '5 boards · Very Worn · Quiet',     image: '/images/boards/seaton-park.jpg' },
  { type: 'board',  name: 'Stratford',                    area: 'Stratford, ON',    lat: 43.372398, lng: -80.982124, desc: '2 boards · Good · Quiet',          image: '/images/boards/stratford-river.jpg' },
];

const TYPE_CONFIG: Record<string, { label: string; symbol: string; color: string }> = {
  club:   { label: 'Club',   symbol: '♜', color: '#1a4fa0' },
  meetup: { label: 'Meetup', symbol: '♞', color: '#0d7a72' },
  board:  { label: 'Board',  symbol: '♝', color: '#8b1a3a' },
};

// Fly to a marker when selected from the sidebar
function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  React.useEffect(() => {
    map.flyTo([lat, lng], 15, { duration: 0.8 });
  }, [lat, lng, map]);
  return null;
}

// Centre of GTA
const GTA_CENTER: [number, number] = [43.7184, -79.3780];
const GTA_ZOOM = 11;

export default function MapPage() {
  const [filter, setFilter]     = useState<string>('all');
  const [selected, setSelected] = useState<number | null>(null);

  const filtered = LOCATIONS.filter(l => filter === 'all' || l.type === filter);

  // Index into the full LOCATIONS array for the FlyTo target
  const selectedLoc = selected !== null ? filtered[selected] : null;

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__content">
            <span className="page-hero__tag">♛ Interactive</span>
            <h1>GTA Chess Map</h1>
            <p>Clubs, meetups, and public boards across the Greater Toronto Area.</p>
          </div>
        </div>
      </section>

      <div className="map-page">
        {/* ── Sidebar ────────────────────────────────────── */}
        <div className="map-page__sidebar">
          <div className="map-sidebar__filters">
            {['all', 'club', 'meetup', 'board'].map(f => (
              <button
                key={f}
                className={`map-sidebar__filter${filter === f ? ' map-sidebar__filter--active' : ''}`}
                onClick={() => { setFilter(f); setSelected(null); }}
              >
                {f === 'all' ? '♟ All' : `${TYPE_CONFIG[f].symbol} ${TYPE_CONFIG[f].label}s`}
              </button>
            ))}
          </div>

          <div className="map-sidebar__count">
            {filtered.length} location{filtered.length !== 1 ? 's' : ''}
          </div>

          <div className="map-sidebar__list">
            {filtered.map((loc, i) => (
              <button
                key={i}
                className={`map-sidebar__item${selected === i ? ' map-sidebar__item--active' : ''}`}
                onClick={() => setSelected(selected === i ? null : i)}
              >
                <span className="map-sidebar__item-emoji">{TYPE_CONFIG[loc.type].symbol}</span>
                <div className="map-sidebar__item-info">
                  <div className="map-sidebar__item-name">{loc.name}</div>
                  <div className="map-sidebar__item-area">{loc.area}</div>
                </div>
                <span className="map-sidebar__item-dot" style={{ background: TYPE_CONFIG[loc.type].color }} />
              </button>
            ))}
          </div>
        </div>

        {/* ── Map ────────────────────────────────────────── */}
        <div className="map-page__main">
          <MapContainer
            center={GTA_CENTER}
            zoom={GTA_ZOOM}
            style={{ height: '100%', width: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {/* Fly to selected sidebar item */}
            {selectedLoc && <FlyTo lat={selectedLoc.lat} lng={selectedLoc.lng} />}

            {/* Render only filtered markers */}
            {filtered.map((loc, i) => (
              <Marker
                key={i}
                position={[loc.lat, loc.lng]}
                icon={makeIcon(TYPE_CONFIG[loc.type].color, TYPE_CONFIG[loc.type].symbol)}
                eventHandlers={{ click: () => setSelected(i) }}
              >
                <Popup>
                  <div className="map-popup">
                    {(loc as any).image && (
                      <div className="map-popup__image">
                        <img src={(loc as any).image} alt={loc.name} />
                      </div>
                    )}
                    <div className="map-popup__type">{TYPE_CONFIG[loc.type].symbol} {TYPE_CONFIG[loc.type].label}</div>
                    <div className="map-popup__name">{loc.name}</div>
                    <div className="map-popup__desc">{loc.desc}</div>
                    {loc.website && (
                      <a className="map-popup__link" href={loc.website} target="_blank" rel="noreferrer">
                        Visit website →
                      </a>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
