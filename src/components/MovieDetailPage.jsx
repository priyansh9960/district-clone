import React, { useMemo, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { initialData } from '../data/mockData';

const MovieDetailPage = () => {
  const { slug } = useParams();
  const location = useLocation();
  const stateItem = location.state && location.state.item;

  const movie = useMemo(() => {
    if (stateItem) return stateItem;
    const pools = [
      initialData.hitsFromPreviousWeeks,
      initialData.sportsManiaTimelessHits,
      initialData.topMarathiMovies,
      initialData.premieringThisWeek,
      initialData.threeDMovies,
    ];
    const all = pools.flat();
    const found = all.find((m) => m.type === 'movie' && m.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug);
    return found || { title: 'Unknown Movie', subtitle: 'UA | Hindi', image: 'https://via.placeholder.com/200x280?text=Movie' };
  }, [slug, stateItem]);

  const meta = 'UA16+ | Hindi | 2 hr 49 min';
  const dates = useMemo(() => {
    const list = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const month = d.toLocaleString('en', { month: 'short' }).toUpperCase();
      const day = d.getDate();
      const wk = d.toLocaleString('en', { weekday: 'short' });
      list.push({ month, day, wk });
    }
    return list;
  }, []);

  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedCinemaId, setSelectedCinemaId] = useState(null);
  const [selectedShowTime, setSelectedShowTime] = useState(null);
  const [filters, setFilters] = useState({ after6pm: false, type: null });
  const navigate = useNavigate();

  const getShowtimesForDate = (idx) => {
    const sets = [
      ['10:00 AM', '12:30 PM', '03:00 PM', '06:00 PM', '08:30 PM'],
      ['09:30 AM', '01:00 PM', '04:00 PM', '07:00 PM', '10:30 PM'],
      ['11:00 AM', '02:00 PM', '05:00 PM', '07:30 PM', '11:00 PM'],
      ['08:30 AM', '12:00 PM', '03:30 PM', '06:30 PM', '09:30 PM'],
    ];
    return sets[idx % sets.length];
  };
  const showtimesForSelectedDate = useMemo(() => getShowtimesForDate(selectedDateIndex), [selectedDateIndex]);
  const cinemas = [
    { id: 'pvr-chakala', logo: 'PVR', name: 'PVR C&B Square Chakala (Formerly Sangam Cinema), Andheri East, Mumbai', meta: '2.2 km away • Allows cancellation', type: 'RECLINERS' },
    { id: 'imax-andheri', logo: 'IMAX', name: 'IMAX Andheri, Mumbai', meta: '3.5 km away • Allows cancellation', type: 'PREMIUM' },
    { id: 'inox-kurla', logo: 'INOX', name: 'INOX Phoenix Marketcity, Kurla', meta: '6.1 km away • Allows cancellation', type: 'CLASSIC' },
  ];

  const onShowtimeClick = (cinema, t, tIndex) => {
    const booking = {
      slug,
      movie: { title: movie.title, image: movie.image, subtitle: movie.subtitle },
      cinema: { id: cinema.id, name: cinema.name, type: cinema.type, logo: cinema.logo },
      date: { ...dates[selectedDateIndex], index: selectedDateIndex },
      time: { label: t, index: tIndex },
    };
    localStorage.setItem('currentBooking', JSON.stringify(booking));
    navigate(`/booking/${slug}/${cinema.id}/${selectedDateIndex}/${tIndex}`);
  };

  const parseTimeToMinutes = (label) => {
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(label);
    if (!m) return 0;
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const mer = m[3].toUpperCase();
    if (mer === 'PM' && h < 12) h += 12;
    if (mer === 'AM' && h === 12) h = 0;
    return h * 60 + min;
  };

  const visibleCinemas = cinemas.filter((c) => !filters.type || filters.type === c.type);

  return (
    <div className="movie-detail">
      <div className="container">
        <div className="movie-header">
          <div className="movie-poster">
            <img src={movie.image} alt={movie.title} onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23e5e7eb"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="14">Movie</text></svg>'; }} />
          </div>
          <div className="movie-info">
            <h1 className="movie-title">{movie.title}</h1>
            <div className="movie-meta">{meta}</div>
            <button className="movie-details-btn">View details</button>
          </div>
        </div>

        <div className="movie-date-chips">
          {dates.map((d, i) => (
            <button key={i} className={`date-chip ${i === selectedDateIndex ? 'active' : ''}`} onClick={() => { setSelectedDateIndex(i); setSelectedCinemaId(null); setSelectedShowTime(null); }}>
              <div className="date-month">{d.month}</div>
              <div className="date-day">{d.day}</div>
              <div className="date-wk">{d.wk}</div>
            </button>
          ))}
        </div>

        <div className="movie-filters">
          <button className="filter-chip">Filters</button>
          <button className={`filter-chip ${filters.after6pm ? 'active' : ''}`} onClick={() => setFilters({ ...filters, after6pm: !filters.after6pm })}>After 6 PM</button>
          <button className={`filter-chip ${filters.type === 'RECLINERS' ? 'active' : ''}`} onClick={() => setFilters({ ...filters, type: filters.type === 'RECLINERS' ? null : 'RECLINERS' })}>Recliners</button>
          <button className={`filter-chip ${filters.type === 'PREMIUM' ? 'active' : ''}`} onClick={() => setFilters({ ...filters, type: filters.type === 'PREMIUM' ? null : 'PREMIUM' })}>Premium Seats</button>
          <button className="filter-chip" disabled>Wheelchair Friendly</button>
          <button className="filter-chip" disabled>Couple Seats</button>
        </div>

        <div className="movie-legend">
          <span className="legend-item">English subtitle</span>
          <span className="legend-dot available" />
          <span className="legend-label">Available</span>
          <span className="legend-dot fast" />
          <span className="legend-label">Filling fast</span>
          <span className="legend-dot almost" />
          <span className="legend-label">Almost full</span>
        </div>

        <div className="cinema-list">
          {visibleCinemas.map((c) => (
            <div key={c.id} className="theatre-block">
              <div className="theatre-header">
                <div className="theatre-left">
                  <div className="theatre-logo">{c.logo}</div>
                  <div className="theatre-details">
                    <div className="theatre-name">{c.name}</div>
                    <div className="theatre-meta">{c.meta}</div>
                  </div>
                </div>
                <button className="theatre-fav">♡</button>
              </div>
              <div className="showtimes">
                {showtimesForSelectedDate.filter((t) => !filters.after6pm || parseTimeToMinutes(t) >= 18 * 60).map((t, i) => (
                  <button key={i} className={`showtime-chip ${selectedCinemaId === c.id && selectedShowTime === t ? 'active' : ''}`} onClick={() => { setSelectedCinemaId(c.id); setSelectedShowTime(t); onShowtimeClick(c, t, i); }}>
                    <div className="showtime-time">{t}</div>
                    <div className="showtime-type">{c.type}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;
