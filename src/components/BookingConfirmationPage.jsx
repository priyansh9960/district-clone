import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const priceForSeat = (seatId, cinemaType) => {
  const row = (seatId || '').charAt(0).toUpperCase();
  const isFront = row === 'A' || row === 'B';
  if (cinemaType === 'RECLINERS') return isFront ? 500 : 300;
  if (cinemaType === 'PREMIUM') return isFront ? 350 : 250;
  return 200;
};

const BookingConfirmationPage = () => {
  const navigate = useNavigate();
  let booking = null;
  try { booking = JSON.parse(localStorage.getItem('currentBooking')); } catch {}

  const summary = useMemo(() => {
    if (!booking || !booking.seats || !booking.cinema) return null;
    const items = booking.seats.map((s) => ({ id: s, price: priceForSeat(s, booking.cinema.type) }));
    const subtotal = items.reduce((a, b) => a + b.price, 0);
    const gst = Math.round(subtotal * 0.18);
    const convenience = 25;
    const total = subtotal + gst + convenience;
    return { items, subtotal, gst, convenience, total };
  }, [booking]);

  if (!booking || !summary) {
    return (
      <div className="container">
        <div className="confirm-page">
          <div className="confirm-card">
            <h2>No booking found</h2>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
          </div>
        </div>
      </div>
    );
  }

  const proceedToPayment = () => {
    const payload = { ...booking, amount: summary.total };
    try { localStorage.setItem('currentBooking', JSON.stringify(payload)); } catch {}
    let isAuthed = false;
    try { const u = JSON.parse(localStorage.getItem('authUser')); isAuthed = !!(u && u.isAuthenticated); } catch {}
    if (!isAuthed) { navigate(`/auth?return=${encodeURIComponent('/payment')}`); return; }
    navigate('/payment');
  };

  return (
    <div className="confirm-page">
      <div className="container">
        <div className="confirm-card">
          <div className="confirm-header">
            <div className="confirm-movie">
              <img src={booking.movie.image} alt={booking.movie.title} onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect width="120" height="160" fill="%23e5e7eb"/><text x="60" y="80" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="12">Movie</text></svg>'; }} />
              <div className="confirm-movie-info">
                <h1 className="confirm-title">{booking.movie.title}</h1>
                <div className="confirm-sub">{booking.movie.subtitle || 'UA | Hindi'}</div>
              </div>
            </div>
            <div className="confirm-theatre">
              <div className="confirm-logo">{booking.cinema.logo}</div>
              <div className="confirm-theatre-info">
                <div className="confirm-theatre-name">{booking.cinema.name}</div>
                <div className="confirm-theatre-meta">{booking.date.wk}, {booking.date.day} {booking.date.month} • {booking.time.label}</div>
              </div>
            </div>
          </div>

          <div className="confirm-seats">
            <div className="confirm-seats-title">Seats</div>
            <div className="confirm-seats-list">{booking.seats.join(', ')}</div>
          </div>

          <div className="confirm-amount">
            <div className="amount-row"><span>Subtotal</span><span>₹{summary.subtotal}</span></div>
            <div className="amount-row"><span>GST (18%)</span><span>₹{summary.gst}</span></div>
            <div className="amount-row"><span>Convenience fee</span><span>₹{summary.convenience}</span></div>
            <div className="amount-total"><span>Total</span><span>₹{summary.total}</span></div>
          </div>

          <div className="confirm-actions">
            <button className="btn btn-outline" onClick={() => navigate(-1)}>Modify Seats</button>
            <button className="btn btn-primary" onClick={proceedToPayment}>Proceed to Payment</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmationPage;
