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
  { type: 'meetup', name: 'Pub Chess at the Madison',     area: 'Annex',            lat: 43.6674, lng: -79.4043, desc: 'Wed 7:45pm · $15',            website: 'https://www.instagram.com/pubchesstoronto/' },
  { type: 'meetup', name: 'Pub Chess at Liberty Village', area: 'Liberty Village',  lat: 43.6382, lng: -79.4207, desc: 'Tue 8pm · $10',               website: 'https://www.instagram.com/pubchesstoronto/' },
  { type: 'meetup', name: 'Hart House Chess Club',        area: 'UofT',             lat: 43.6651, lng: -79.3956, desc: 'Fri 4pm · Free',                    website: 'https://harthousechess.com/' },
  { type: 'meetup', name: 'Dufferin Mall Chess Club',     area: 'Dufferin Mall',    lat: 43.6546, lng: -79.4352, desc: 'Tue 6:15pm · Free',                    website: 'https://www.instagram.com/chess.dufferinmall/' },

  { type: 'board',  name: 'Cawthra Playground',           area: 'Old Toronto',      lat: 43.6760,   lng: -79.4140,   desc: '1 board · Good · Quiet',         image: '/images/boards/cawthra-playground.jpg' },
  { type: 'board',  name: 'Charles G. Williams Park',     area: 'Old Toronto',      lat: 43.6476,   lng: -79.4435,   desc: '3 boards · Good · Quiet',         image: '/images/boards/charles-g-williams-park.jpg' },
  { type: 'board',  name: 'Cruickshank Park',             area: 'York',             lat: 43.7022,   lng: -79.5262,   desc: '3 boards · Good · Quiet',         image: '/images/boards/cruickshank-park.jpg' },
  { type: 'board',  name: 'Don Panos Parkette',           area: 'Old Toronto',      lat: 43.6756,   lng: -79.4567,   desc: '3 boards · Good · Quiet',         image: '/images/boards/don-panos-parkette.jpg' },
  { type: 'board',  name: 'Driftwood Community Centre',   area: 'North York',       lat: 43.7657,   lng: -79.5189,   desc: '3 boards · Good · Quiet',         image: '/images/boards/driftwood-community-centre.jpg' },
  { type: 'board',  name: 'Dufferin Grove Park',          area: 'Old Toronto',      lat: 43.6567,   lng: -79.4328,   desc: '3 boards · Good · Quiet',         image: '/images/boards/dufferin-grove-park.jpg' },
  { type: 'board',  name: 'Dundas St. Clarens Parkette',  area: 'Old Toronto',      lat: 43.6499,   lng: -79.4385,   desc: '3 boards · Good · Quiet',         image: '/images/boards/dundas-st-clarens-parkette.jpg' },
  { type: 'board',  name: 'Dundas Watkinson Parkette',    area: 'North York',       lat: 43.6653,   lng: -79.4605,   desc: '3 boards · Good · Quiet',         image: '/images/boards/watkinson-parkette.jpg' },
  { type: 'board',  name: 'Ernie Lustig Rainbow Park',    area: 'North York',       lat: 43.7202,   lng: -79.4833,   desc: '2 boards · Good · Quiet',         image: '/images/boards/rainbow-park.jpg' },
  { type: 'board',  name: 'Fairhaven Park',               area: 'Etobicoke',        lat: 43.7024,   lng: -79.5460,   desc: '3 boards · Good · Quiet',         image: '/images/boards/fairhaven-park.jpg' },
  { type: 'board',  name: 'Gord and Irene Risk Community Centre',area: 'North York',lat: 43.7473,   lng: -79.5676,   desc: '1 board · Good · Quiet',          image: '/images/boards/gord-and-irene-risk-park.jpg' },
  { type: 'board',  name: 'Grandravine Community Centre', area: 'North York',       lat: 43.7520,   lng: -79.4904,   desc: '3 boards · Good · Quiet',         image: '/images/boards/grandravine-community-centre.jpg' },
  { type: 'board',  name: 'Harrison-Dovercourt Parkette', area: 'Old Toronto',      lat: 43.6505,   lng: -79.4245,   desc: '3 boards · Good · Quiet',         image: '/images/boards/harrison-dovercourt-parkette.jpg' },
  { type: 'board',  name: 'Hidden Trail Park',            area: 'North York',       lat: 43.7841,   lng: -79.4584,   desc: '3 boards · Good · Quiet',         image: '/images/boards/hidden-trail-park.jpg' },
  { type: 'board',  name: 'Hillsdale Avenue Park',        area: 'Old Toronto',      lat: 43.7040,   lng: -79.3964,   desc: '3 boards · Good · Quiet',         image: '/images/boards/hillsdale-avenue-park.jpg' },
  { type: 'board',  name: 'Humber Arboretum',             area: 'Etobicoke',        lat: 43.7256,   lng: -79.6073,   desc: '2 boards · Good · Quiet',         image: '/images/boards/humber-arboretum.jpg' },
  { type: 'board',  name: 'Humbertown Park',              area: 'Etobicoke',        lat: 43.6584,   lng: -79.5199,   desc: '3 boards · Good · Quiet',         image: '/images/boards/humbertown-park.jpg' },
  { type: 'board',  name: 'Irving W. Chapley Community Centre', area: 'North York', lat: 43.7635,   lng: -79.4558,   desc: '3 boards · Good · Quiet',         image: '/images/boards/irving-w-chapley-park.jpg' },
  { type: 'board',  name: 'Jamie Bell Adventure Playground',area: 'Old Toronto',    lat: 43.6437,   lng: -79.4571,   desc: '2 boards · Good · Quiet',         image: '/images/boards/jamie-bell-adventure-playground.jpg' },
  { type: 'board',  name: 'Jane/Sheppard Library',        area: 'North York',       lat: 43.7399,   lng: -79.5096,   desc: '2 boards · Good · Quiet',         image: '/images/boards/jane-sheppard-library.jpg' },
  { type: 'board',  name: 'Kenaston Park',                area: 'North York',       lat: 43.7672,   lng: -79.3858,   desc: '2 boards · Good · Loud',         image: '/images/boards/kenaston-park.jpg' },
  { type: 'board',  name: 'La Rose Park',                 area: 'Etobicoke',        lat: 43.6858,   lng: -79.5178,   desc: '2 boards · Good · Quiet',         image: '/images/boards/la-rose-park.jpg' },
  { type: 'board',  name: 'Malta Park',                   area: 'Old Toronto',      lat: 43.6654,   lng: -79.4752,   desc: '2 boards · Good · Quiet',         image: '/images/boards/malta-park.jpg' },
  { type: 'board',  name: 'Manor Community Green',        area: 'North York',       lat: 43.7047,   lng: -79.3879,   desc: '2 boards · Good · Quiet',         image: '/images/boards/manor-community-green.jpg' },
  { type: 'board',  name: 'Maple Leaf Park',              area: 'North York',       lat: 43.7160,   lng: -79.4927,   desc: '2 boards · Good · Quiet',         image: '/images/boards/maple-leaf-park.jpg' },
  { type: 'board',  name: 'Margaret Fairley Park',        area: 'Old Toronto',      lat: 43.6605,   lng: -79.4056,   desc: '2 boards · Good · Quiet',         image: '/images/boards/margaret-fairley-park.jpg' },
  { type: 'board',  name: 'Matt Cohen Park',              area: 'Old Toronto',      lat: 43.6666,   lng: -79.4034,   desc: '2 boards · Good · Quiet',         image: '/images/boards/matt-cohen-park.jpg' },
  { type: 'board',  name: 'McAllister Park',              area: 'North York',       lat: 43.7529,   lng: -79.4400,   desc: '2 boards · Good · Quiet',         image: '/images/boards/mcallister-park.jpg' },
  { type: 'board',  name: 'Oakdale Community Centre',     area: 'North York',       lat: 43.7481,   lng: -79.5130,   desc: '2 boards · Good · Quiet',         image: '/images/boards/oakdale-park-community-centre.jpg' },
  { type: 'board',  name: 'Oakwood Village Library',      area: 'North York',       lat: 43.6866,   lng: -79.4383,   desc: '2 boards · Good · Quiet',         image: '/images/boards/oakwood-village.jpg' },
  { type: 'board',  name: 'Port Rowan',                   area: 'Port Rowan Lookout',lat: 42.6225,  lng: -80.4494,   desc: '1 boards · Good · Quiet',         image: '/images/boards/port-rowan.jpg' },
  { type: 'board',  name: 'Ramsden Park',                 area: 'Old Toronto',      lat: 43.6766,   lng: -79.3933,   desc: '2 boards · Good · Quiet',         image: '/images/boards/ramsden-park.jpg' },
  { type: 'board',  name: 'Roseneath Park',               area: 'York',             lat: 43.6824,   lng: -79.4344,   desc: '2 boards · Good · Quiet',         image: '/images/boards/roseneath-park.jpg' },
  { type: 'board',  name: 'Rustic Park',                  area: 'North York',       lat: 43.7136,   lng: -79.5043,   desc: '2 boards · Good · Quiet',         image: '/images/boards/rustic-park.jpg' },
  { type: 'board',  name: 'Seaton Park',                  area: 'Old Toronto',      lat: 43.6656,   lng: -79.4104,   desc: '5 boards · Very Worn · Quiet',     image: '/images/boards/seaton-park.jpg' },
  { type: 'board',  name: 'Serena Gundy Park',            area: 'East York',        lat: 43.7184,   lng: -79.3564,   desc: '2 boards · Good · Quiet',         image: '/images/boards/serena-gundy-park.jpg' },
  { type: 'board',  name: 'Sheppard East Park',           area: 'Scarborough',      lat: 43.7641,   lng: -79.3976,   desc: '1 board · Slightly Worn · Loud',   image: '/images/boards/sheppard-east-park.jpg' },
  { type: 'board',  name: 'Stonehouse Park',              area: 'Etobicoke',        lat: 43.6802,   lng: -79.5646,   desc: '2 boards · Good · Quiet',         image: '/images/boards/stonehouse-park.jpg' },
  { type: 'board',  name: 'Stratford',                    area: 'Stratford, ON',    lat: 43.372398, lng: -80.982124, desc: '2 boards · Good · Quiet',          image: '/images/boards/stratford-river.jpg' },
  { type: 'board',  name: 'Symington Avenue Park',        area: 'Old Toronto',      lat: 43.6669,   lng: -79.4520,   desc: '2 boards · Good · Quiet',         image: '/images/boards/symington-avenue-playground.jpg' },
  { type: 'board',  name: 'Toronto Carpet Factory',       area: 'Old Toronto',      lat: 43.6376,   lng: -79.4254,   desc: '2 boards · Good · Quiet',         image: '/images/boards/toronto-carpet-factory.jpg' },
  { type: 'board',  name: 'Wadsworth Park',               area: 'Old Toronto',      lat: 43.6722,   lng: -79.4575,   desc: '2 boards · Good · Quiet',         image: '/images/boards/wadsworth-park.jpg' },
  { type: 'board',  name: 'Zorra Park',                   area: 'Etobicoke',        lat: 43.6211,   lng: -79.5208,   desc: '2 boards · Good · Quiet',         image: '/images/boards/zorra-park.jpg' },
  
  
  
  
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
