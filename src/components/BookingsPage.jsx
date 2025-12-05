import React, { useState } from 'react';

const tabs = ['Dining', 'Events', 'Movies'];

const BookingsPage = () => {
  const [active, setActive] = useState('Dining');
  const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=128x128&data=https://www.district.in';

  return (
    <div className="container">
      <div className="bookings-page">
        <div className="bookings-title">Review your bookings</div>
        <div className="segmented">
          {tabs.map((t) => (
            <button
              key={t}
              className={`seg-btn ${active === t ? 'active' : ''}`}
              onClick={() => setActive(t)}
            >{t}</button>
          ))}
        </div>

        {active === 'Events' ? (
          <div className="qr-card">
            <div className="qr-content">
              <div className="qr-text">
                <div className="qr-title">Download district app to view detailed booking history</div>
                <div className="qr-sub">You will also get</div>
                <ul className="qr-list">
                  <li>Exclusive offers and deals</li>
                  <li>Pay via District</li>
                </ul>
              </div>
              <img className="qr-image" src={qrUrl} alt="QR" />
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-illustration" aria-hidden="true">🎟️</div>
            <div className="empty-text">No bookings yet!</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingsPage;
