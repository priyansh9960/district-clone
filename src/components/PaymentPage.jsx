import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const priceForSeat = (seatId, cinemaType) => {
  const row = (seatId || '').charAt(0).toUpperCase();
  const isFront = row === 'A' || row === 'B';
  if (cinemaType === 'RECLINERS') return isFront ? 500 : 300;
  if (cinemaType === 'PREMIUM') return isFront ? 350 : 250;
  return 200;
};

const PaymentPage = () => {
  const navigate = useNavigate();
  let booking = null;
  try { booking = JSON.parse(localStorage.getItem('currentBooking')); } catch {}

  const summary = useMemo(() => {
    if (!booking || !booking.cinema) return null;

    // Activity bookings: no seats, use a flat amount from amountEstimate
    if (booking.movie && booking.movie.type === 'activity') {
      const base = Number(booking.amountEstimate || 0) || 0;
      const gst = Math.round(base * 0.18);
      const convenience = 25;
      const total = base + gst + convenience;
      return {
        items: [{ id: booking.slug, price: base }],
        subtotal: base,
        gst,
        convenience,
        total,
      };
    }

    if (!booking.seats) return null;
    const items = booking.seats.map((s) => ({ id: s, price: priceForSeat(s, booking.cinema.type) }));
    const subtotal = items.reduce((a, b) => a + b.price, 0);
    const gst = Math.round(subtotal * 0.18);
    const convenience = 25;
    const total = subtotal + gst + convenience;
    return { items, subtotal, gst, convenience, total };
  }, [booking]);

  const [method, setMethod] = useState('UPI');
  const [status, setStatus] = useState('idle');

  const ensureAuth = () => {
    let isAuthed = false;
    try { const u = JSON.parse(localStorage.getItem('authUser')); isAuthed = !!(u && u.isAuthenticated); } catch {}
    if (!isAuthed) { navigate(`/auth?return=${encodeURIComponent('/payment')}`); return false; }
    return true;
  };

  const payNow = () => {
    if (!ensureAuth()) return;
    setStatus('processing');
    setTimeout(() => {
      const receipt = {
        id: `TXN-${Math.floor(100000 + Math.random()*900000)}`,
        amount: summary.total,
        method,
        at: Date.now(),
        status: 'success',
      };
      try {
        localStorage.setItem('lastPayment', JSON.stringify(receipt));
        const current = JSON.parse(localStorage.getItem('currentBooking') || '{}');
        current.paid = true;
        current.amount = summary.total;
        current.payment = receipt;
        localStorage.setItem('currentBooking', JSON.stringify(current));
        const history = JSON.parse(localStorage.getItem('bookingsHistory') || '[]');
        history.push(current);
        localStorage.setItem('bookingsHistory', JSON.stringify(history));

        const d = current.date || {};
        const showKey = `${current.slug}|${current.cinema.id}|${d.day}-${d.month}-${d.wk}|${current.time}`.replace(/\s+/g, ' ').trim();
        const map = JSON.parse(localStorage.getItem('reservedSeats') || '{}');
        const existing = new Set(map[showKey] || []);
        (current.seats || []).forEach(s => existing.add(s));
        map[showKey] = Array.from(existing);
        localStorage.setItem('reservedSeats', JSON.stringify(map));
      } catch {}
      setStatus('success');
    }, 1200);
  };

  if (!booking || !summary) {
    return (
      <div className="container">
        <div className="payment-page">
          <div className="payment-card">
            <h2>No booking found</h2>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="container">
        <div className="payment-card">
          <div className="payment-header">
            <div className="payment-title">Payment</div>
            <div className="payment-meta">
              {booking.movie.title}
              {booking.movie.type === 'activity' ? (
                <>  • {booking.cinema.name}</>
              ) : (
                booking.date && booking.time && booking.time.label && (
                  <> • {booking.date.wk}, {booking.date.day} {booking.date.month} • {booking.time.label}</>
                )
              )}
            </div>
          </div>

          <div className="confirm-amount">
            <div className="amount-row"><span>Subtotal</span><span>₹{summary.subtotal}</span></div>
            <div className="amount-row"><span>GST (18%)</span><span>₹{summary.gst}</span></div>
            <div className="amount-row"><span>Convenience fee</span><span>₹{summary.convenience}</span></div>
            <div className="amount-total"><span>Total</span><span>₹{summary.total}</span></div>
          </div>

          <div className="payment-methods">
            <div className="payment-methods-title">Select payment method</div>
            <div className="payment-methods-grid">
              {['UPI','Card','NetBanking','Wallet'].map((m) => (
                <button key={m} className={`payment-method ${method === m ? 'active' : ''}`} onClick={() => setMethod(m)}>{m}</button>
              ))}
            </div>
          </div>

          {status === 'idle' && (
            <div className="payment-actions">
              <button className="btn btn-outline" onClick={() => navigate(-1)}>Back</button>
              <button className="btn btn-primary" onClick={payNow}>Pay Now</button>
            </div>
          )}

          {status === 'processing' && (
            <div className="loading-container"><div className="spinner" /><p>Processing payment...</p></div>
          )}

          {status === 'success' && (
            <div className="payment-success">
              <h2>Payment Successful</h2>
              <p>Your tickets are booked. Transaction ID: {JSON.parse(localStorage.getItem('lastPayment')).id}</p>
              <div style={{display:'flex', gap:12, justifyContent:'center'}}>
                <button className="btn btn-outline" onClick={() => navigate('/ticket')}>View Ticket</button>
                <button className="btn btn-primary" onClick={() => navigate('/ticket')}>Download PDF</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
