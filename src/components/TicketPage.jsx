import React, { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const TicketPage = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  let booking = null;
  try { booking = JSON.parse(localStorage.getItem('currentBooking')); } catch {}
  let receipt = null;
  try { receipt = JSON.parse(localStorage.getItem('lastPayment')); } catch {}

  const qrData = useMemo(() => {
    if (!booking || !receipt) return 'district-ticket';
    const payload = {
      id: receipt.id,
      movie: booking.movie.title,
      seats: booking.seats,
      date: booking.date,
      time: booking.time,
      theatre: booking.cinema.name,
      amount: booking.amount,
    };
    return encodeURIComponent(JSON.stringify(payload));
  }, [booking, receipt]);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrData}`;

  const downloadPdf = () => {
    window.print();
  };

  if (!booking || !receipt) {
    return (
      <div className="container">
        <div className="ticket-page">
          <div className="ticket-card">
            <h2>No ticket found</h2>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ticket-page" ref={ref}>
      <div className="container">
        <div className="ticket-card">
          <div className="ticket-header">
            <div className="ticket-movie">
              <img src={booking.movie.image} alt={booking.movie.title} onError={(e) => { e.target.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect width="120" height="160" fill="%23e5e7eb"/><text x="60" y="80" text-anchor="middle" dominant-baseline="middle" fill="%236b7280" font-size="12">Movie</text></svg>'; }} />
              <div className="ticket-movie-info">
                <h1 className="ticket-title">{booking.movie.title}</h1>
                <div className="ticket-sub">{booking.movie.subtitle || 'UA | Hindi'}</div>
              </div>
            </div>
            <div className="ticket-theatre">
              <div className="ticket-logo">{booking.cinema.logo}</div>
              <div className="ticket-theatre-info">
                <div className="ticket-theatre-name">{booking.cinema.name}</div>
                <div className="ticket-theatre-meta">{booking.date.wk}, {booking.date.day} {booking.date.month} • {booking.time.label}</div>
              </div>
            </div>
          </div>

          <div className="ticket-body">
            <div className="ticket-seats">
              <div className="ticket-seats-title">Seats</div>
              <div className="ticket-seats-list">{booking.seats.join(', ')}</div>
            </div>
            <div className="ticket-qr">
              <img src={qrUrl} alt="Ticket QR" />
            </div>
          </div>

          <div className="ticket-footer">
            <div className="ticket-amount">Paid ₹{booking.amount}</div>
            <div className="ticket-txn">Txn ID: {receipt.id}</div>
          </div>

          <div className="ticket-actions">
            <button className="btn btn-outline" onClick={() => navigate('/')}>Home</button>
            <button className="btn btn-primary" onClick={downloadPdf}>Download PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketPage;
