import React, { useMemo, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { initialData } from '../data/mockData';

const SeatSelectionPage = () => {
  const { slug, cinemaId, dateIndex, timeIndex } = useParams();
  const navigate = useNavigate();
  const loc = useLocation();

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem('currentBooking')) || null; } catch { return null; }
  })();

  const movie = useMemo(() => {
    if (stored && stored.movie) return stored.movie;
    const pools = [
      initialData.hitsFromPreviousWeeks,
      initialData.sportsManiaTimelessHits,
      initialData.topMarathiMovies,
      initialData.premieringThisWeek,
      initialData.threeDMovies,
    ];
    const all = pools.flat();
    const found = all.find((m) => m.type === 'movie' && m.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug);
    return found || { title: 'Unknown Movie', subtitle: 'UA | Hindi', image: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280"><rect width="200" height="280" fill="%23e5e7eb"/><text x="100" y="140" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="14">Movie</text></svg>' };
  }, [slug, stored]);

  const cinema = useMemo(() => {
    if (stored && stored.cinema) return stored.cinema;
    const cinemas = [
      { id: 'pvr-chakala', logo: 'PVR', name: 'PVR C&B Square Chakala (Formerly Sangam Cinema), Andheri East, Mumbai', type: 'RECLINERS' },
      { id: 'imax-andheri', logo: 'IMAX', name: 'IMAX Andheri, Mumbai', type: 'PREMIUM' },
      { id: 'inox-kurla', logo: 'INOX', name: 'INOX Phoenix Marketcity, Kurla', type: 'CLASSIC' },
    ];
    return cinemas.find(c => c.id === cinemaId) || { id: cinemaId, logo: '🎬', name: 'Selected Theatre', type: 'CLASSIC' };
  }, [cinemaId, stored]);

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

  const getShowtimesForDate = (idx) => {
    const sets = [
      ['10:00 AM', '12:30 PM', '03:00 PM', '06:00 PM', '08:30 PM'],
      ['09:30 AM', '01:00 PM', '04:00 PM', '07:00 PM', '10:30 PM'],
      ['11:00 AM', '02:00 PM', '05:00 PM', '07:30 PM', '11:00 PM'],
      ['08:30 AM', '12:00 PM', '03:30 PM', '06:30 PM', '09:30 PM'],
    ];
    return sets[idx % sets.length];
  };

  const selectedDate = dates[Number(dateIndex)] || (stored && stored.date) || { month: 'MON', day: 1, wk: 'Mon' };
  const selectedTimeList = getShowtimesForDate(Number(dateIndex));
  const selectedTime = selectedTimeList[Number(timeIndex)] || (stored && stored.time && stored.time.label) || '06:00 PM';

  const getLayoutForCinema = (cid) => {
    if (cid === 'pvr-chakala') return { rows: 6, cols: 12, recliner: true };
    if (cid === 'imax-andheri') return { rows: 8, cols: 12, premium: true };
    return { rows: 10, cols: 14 };
  };

  const layout = getLayoutForCinema(cinema.id);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const showKey = useMemo(() => {
    const d = selectedDate;
    return `${slug}|${cinema.id}|${d.day}-${d.month}-${d.wk}|${selectedTime}`;
  }, [slug, cinema.id, selectedDate, selectedTime]);

  const reservedSet = useMemo(() => {
    try {
      const map = JSON.parse(localStorage.getItem('reservedSeats') || '{}');
      const arr = map[showKey] || [];
      return new Set(arr);
    } catch { return new Set(); }
  }, [showKey]);

  const priceForSeat = (seatId, cinemaType) => {
    const row = (seatId || '').charAt(0).toUpperCase();
    const isFront = row === 'A' || row === 'B';
    if (cinemaType === 'RECLINERS') return isFront ? 500 : 300;
    if (cinemaType === 'PREMIUM') return isFront ? 350 : 250;
    return 200;
  };

  const estimatedSubtotal = useMemo(() => {
    return selectedSeats.reduce((sum, s) => sum + priceForSeat(s, cinema.type), 0);
  }, [selectedSeats, cinema.type]);

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) return prev.filter((s) => s !== seatId);
      if (prev.length >= 8) return prev;
      return [...prev, seatId];
    });
  };

  const proceed = () => {
    let isAuthed = false;
    try {
      const u = JSON.parse(localStorage.getItem('authUser'));
      isAuthed = !!(u && u.isAuthenticated);
    } catch {}

    if (!isAuthed) {
      navigate(`/auth?return=${encodeURIComponent(loc.pathname)}`);
      return;
    }

    const booking = {
      slug,
      movie,
      cinema,
      date: selectedDate,
      time: selectedTime,
      seats: selectedSeats,
      seatCount: selectedSeats.length,
      amountEstimate: estimatedSubtotal,
      updatedAt: Date.now(),
    };
    try {
      localStorage.setItem('currentBooking', JSON.stringify(booking));
    } catch {}
    navigate('/confirm');
  };

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <div className="booking-movie">
            <img src={movie.image} alt={movie.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/160x220?text=Movie'; }} />
            <div className="booking-movie-info">
              <h1 className="booking-title">{movie.title}</h1>
              <div className="booking-sub">{movie.subtitle || 'UA | Hindi'}</div>
            </div>
          </div>
          <div className="booking-summary">
            <div className="booking-theatre">
              <div className="booking-logo">{cinema.logo}</div>
              <div className="booking-theatre-info">
                <div className="booking-theatre-name">{cinema.name}</div>
                <div className="booking-theatre-meta">{selectedDate.wk}, {selectedDate.day} {selectedDate.month} • {selectedTime}</div>
              </div>
            </div>
            <div className="booking-label">{cinema.type}</div>
          </div>
        </div>

        <div className="booking-legend">
          <div className="legend-dot available" />
          <span>Available</span>
          <div className="legend-dot fast" />
          <span>Filling fast</span>
          <div className="legend-dot almost" />
          <span>Almost full</span>
        </div>

        <div className="screen-bar">Screen this way</div>
        <div className="seat-grid">
          {Array.from({ length: layout.rows }).map((_, r) => (
            <div key={`row-${r}`} className="seat-row">
              {Array.from({ length: layout.cols }).map((_, col) => {
                const id = `${String.fromCharCode(65 + r)}${col + 1}`;
                const alreadyReserved = reservedSet.has(id);
                const booked = alreadyReserved || (r + col) % 11 === 0;
                const premium = layout.premium && r < 2;
                const recliner = layout.recliner && r < 2;
                const cls = `seat ${booked ? 'booked' : 'available'} ${selectedSeats.includes(id) ? 'selected' : ''} ${premium ? 'premium' : ''} ${recliner ? 'recliner' : ''}`;
                return (
                  <button key={id} className={cls} disabled={booked} onClick={() => toggleSeat(id)}>
                    {id}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="booking-actions">
          <div className="booking-selected">{selectedSeats.length > 0 ? `Selected: ${selectedSeats.join(', ')} • Estimated ₹${estimatedSubtotal}` : 'Select seats'}</div>
          <button className="btn btn-primary" disabled={selectedSeats.length === 0} onClick={proceed}>Proceed</button>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionPage;
