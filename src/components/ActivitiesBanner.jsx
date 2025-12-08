import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ACTIVITIES = [
  {
    id: 'paradox-museum',
    title: "Paradox Museum Mumbai",
    subtitle: "Paradox Museum Mumbai, Mumbai",
    price: '₹590 onwards',
    image: '/events/paradox.png',
  },
  {
    id: 'mystery-rooms',
    title: 'Mystery Rooms | Andheri West',
    subtitle: 'Mystery Rooms, Andheri Mumbai - OFFICIAL Escape Rooms, Mumbai',
    price: '₹800 onwards',
    image: '/events/mystery.png',
  },
  {
    id: 'dave-busters',
    title: "Dave & Buster's | Infiniti Mall - Andheri",
    subtitle: "Dave & Buster's Mumbai, Mumbai",
    price: '₹999 onwards',
    image: '/events/palacio.png',
  },
  {
    id: 'game-palacio',
    title: 'The Game Palacio | Kurla',
    subtitle: 'The Game Palacio, Mumbai',
    price: '₹235 onwards',
    image: '/events/palacio.png',
  },
];

const ActivitiesBanner = () => {
  const navigate = useNavigate();
  const trackRef = useRef(null);

  const handleBook = (activity) => {
    navigate(`/activities/${activity.id}`);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || ACTIVITIES.length <= 1) return;

    let index = 0;
    const id = setInterval(() => {
      index = (index + 1) % ACTIVITIES.length;
      el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
    }, 5000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="activities-banner">
      <div className="activities-banner-track" ref={trackRef}>
        {ACTIVITIES.map((a) => (
          <div key={a.id} className="activities-banner-slide">
            <div className="activities-banner-left">
              <div className="activities-tag">Daily, Multiple slots</div>
              <h1 className="activities-title">{a.title}</h1>
              <p className="activities-sub">{a.subtitle}</p>
              <p className="activities-price">{a.price}</p>
              <button className="activities-cta" onClick={() => handleBook(a)}>Book tickets</button>
            </div>
            <div className="activities-banner-right">
              <img src={a.image} alt={a.title} onError={(e) => { e.target.src = 'https://via.placeholder.com/340x440/111827/ffffff?text=Activity'; }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesBanner;
